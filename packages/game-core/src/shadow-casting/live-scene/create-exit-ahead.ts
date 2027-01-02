/* @layer bridge-wasm @kind logic */
import { fluidNow } from '../../fluid/fluid-now';
import { copyTiles } from '../../land-builder/copy-tiles';
import { stillPictures } from '../../land-builder/still-pictures';
import type { LandBuilder } from '../../land-builder';
import { nextLands } from '../../next-land';
import type { CoreLightFrame } from '../core-frame';
import { LAND_PART } from './create-exit-ahead.constants';
import type { ExitOrder } from './create-exit-ahead.type';
import { isSameExit } from './is-same-exit';
import { DUNGEON_MODULE, LOOK_AHEAD_FRAMES } from './live-scene.constants';
import type { LiveFrame, LivePlace, ShadowRenderer } from './live-scene.type';
import { openExit } from './open-exit';
import { prepareExit } from './prepare-exit';

const isInRoom = ({ room, mainModule, submodule }: CoreLightFrame): boolean => Boolean(room) && mainModule === DUNGEON_MODULE && submodule === 0;

const takesNeighbor = (exit: ExitOrder, core: CoreLightFrame): boolean => {
  const area = exit.neighbors[exit.next];
  if (area === undefined) return false;
  const tiles = core.nextTiles(area);
  if (tiles) exit.beside.push({ area, tiles: copyTiles(tiles) });
  exit.next++;
  return true;
};

const createExitAhead = (renderer: ShadowRenderer, builder: LandBuilder) => {
  let exit: ExitOrder | null = null, place: LivePlace | null = null, turn = 0;

  const exitOf = (frame: LiveFrame): ExitOrder | null => {
    const [land] = nextLands(frame.core), isJoined = (fluidNow.parts & LAND_PART) !== 0;
    if (!land || !frame.project.screens[land.area]) return null;
    if (exit && isSameExit(exit, frame, land.area, isJoined)) return exit;
    const opened = openExit(frame, land, isJoined);
    if (opened) {
      place = null;
      exit = opened;
    }
    return opened;
  };

  const follow = (frame: LiveFrame): void => {
    if (!isInRoom(frame.core)) return;
    if (exit?.ready && turn++ % LOOK_AHEAD_FRAMES !== 0) return;
    const now = exitOf(frame);
    if (!now || now.ready || takesNeighbor(now, frame.core)) return;
    const built = builder.of({ ...now.order, isAhead: true });
    if (!built) return;
    const { area, project, tiles } = now.order;
    place = { area, project, scene: built.scene, aboveWater: built.aboveWater, words: tiles.words, pictures: stillPictures(tiles), beside: now.beside.length };
    prepareExit(renderer, now, built.scene, frame.view);
    now.ready = true;
  };
  return { follow, place: () => place, clear: () => { exit = null; place = null; turn = 0; } };
};

export { createExitAhead };
