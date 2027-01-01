/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../../fluid/fluid-now';
import { openBeside } from '../../fluid/place-tiles';
import { copyTiles } from '../../land-builder/copy-tiles';
import { stillPictures } from '../../land-builder/still-pictures';
import type { LandBeside, LandBuilder, LandOrder } from '../../land-builder';
import { nextLands } from '../../next-land';
import { joinedScene, windowOver } from '../joined-land';
import { DUNGEON_MODULE, LOOK_AHEAD_FRAMES } from './live-scene.constants';
import type { LiveFrame, LivePlace, ShadowRenderer } from './live-scene.type';

interface ExitOrder {
  order: LandOrder;
  room: number;
  stage: number;
  isJoined: boolean;
  center: readonly [number, number] | null;
  home: readonly [number, number];
  neighbors: readonly number[];
  beside: LandBeside[];
  next: number;
  ready: boolean;
}

const LAND_PART = 1;

const createExitAhead = (renderer: ShadowRenderer, builder: LandBuilder) => {
  let exit: ExitOrder | null = null, place: LivePlace | null = null, turn = 0;

  const follow = ({ core, project, view }: LiveFrame): void => {
    if (!core.room || core.mainModule !== DUNGEON_MODULE || core.submodule !== 0) return;
    const isJoined = (fluidNow.parts & LAND_PART) !== 0;
    if (exit?.ready && turn++ % LOOK_AHEAD_FRAMES !== 0) return;
    const [land] = nextLands(core);
    if (!land || !project.screens[land.area]) return;
    if (!exit || exit.room !== core.room.index || exit.stage !== core.stage || exit.order.project !== project || exit.order.area !== land.area || exit.isJoined !== isJoined) {
      const tiles = land.tiles();
      if (!tiles) return;
      place = null;
      const beside: LandBeside[] = [];
      exit = {
        room: core.room.index, stage: core.stage, center: land.exitCenter ?? null, home: land.home, isJoined,
        order: { area: land.area, project, tiles: copyTiles(tiles), beside: isJoined ? beside : undefined },
        neighbors: isJoined ? openBeside(land.area) : [], beside, next: 0, ready: false,
      };
    }
    if (exit.ready) return;
    // The core uses one scratch area for all predictions. Copy each neighbor
    // before requesting another, spreading the reads across indoor frames.
    const next = exit.neighbors[exit.next];
    if (next !== undefined) {
      const tiles = core.nextTiles(next);
      if (tiles) exit.beside.push({ area: next, tiles: copyTiles(tiles) });
      exit.next++;
      return;
    }
    const built = builder.of({ ...exit.order, isAhead: true });
    if (!built) return;
    const { area, tiles } = exit.order;
    place = { area, project, scene: built.scene, aboveWater: built.aboveWater, words: tiles.words, pictures: stillPictures(tiles), beside: exit.beside.length };
    if (!exit.isJoined) renderer.prepareScene(built.scene);
    else if (exit.center) {
      const [x, y] = exit.center, left = Math.floor(x - view.width / 2), top = Math.floor(y - view.height / 2);
      const seen = { left, top, right: left + view.width, bottom: top + view.height };
      const window = windowOver(seen, renderer.quality() === 'low' ? 'near' : 'full', null);
      const scene = joinedScene(window, [{ area: land.area, home: exit.home, scene: built.scene }]);
      renderer.prepareOutdoor({ window, scene });
    }
    exit.ready = true;
  };
  return { follow, place: () => place, clear: () => { exit = null; place = null; turn = 0; } };
};

export { createExitAhead };
