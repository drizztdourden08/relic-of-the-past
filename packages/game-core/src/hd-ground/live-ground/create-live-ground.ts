/* @layer bridge-wasm @kind logic */
import { isPreparing } from '../../fluid/place-tiles';
import { nextLands } from '../../next-land';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { LOOK_AHEAD_FRAMES, NO_AREA } from '../../shadow-casting/live-scene/live-scene.constants';
import { createCuts } from '../ground-cuts';
import { NO_SHADE, shadeAt } from '../ground-shade';
import type { GroundPlace } from '../ground-bake';
import type { GroundScene } from '../ground-renderer';
import type { GroundParts } from '../ground-surfaces';
import { createGroundLife } from './create-ground-life';
import { createBladeLife } from './create-blade-life';
import { createSpikeLife } from './create-spike-life';
import { createGroundStore } from './create-ground-store';
import { createJoinedScenes } from './create-joined-scenes';
import { landNow } from './land-now';
import { ENTRY_BYTES, LEFT_ALONE, ROOM_KEYS } from './live-ground.constants';
import type { GroundLook, LandNow, LiveGround } from './live-ground.type';
import { shownTiles } from './shown-tiles';

const inView = ({ home: [x, y], ground }: GroundPlace, { left, top, core: { mask } }: GroundLook): boolean =>
  x < left + mask.width && y < top + mask.height && x + ground.width > left && y + ground.height > top;

const outdoorsAt = ({ room, area }: CoreLightFrame): number => (room ? NO_AREA : area);

const showsAny = ({ hasGrass, hasStone, hasFloors, hasWalls, hasSpikes }: GroundParts, isRoom: boolean): boolean => hasWalls || (isRoom ? hasFloors || hasSpikes : hasGrass || hasStone);

const canShow = ({ core, colors, parts, hasTraps }: GroundLook): boolean =>
  core.isFresh && (showsAny(parts, core.room !== null) || (hasTraps && core.room !== null)) && !LEFT_ALONE.has(outdoorsAt(core)) && colors.entries.length === core.mask.width * core.mask.height * ENTRY_BYTES;

const shadeOf = ({ core: { room, area }, hasShades, project, hour }: GroundLook): GroundScene['shade'] => (room || !hasShades ? NO_SHADE : shadeAt(project, area, hour));

const createLiveGround = (): LiveGround => {
  const lifeAt = createGroundLife(), store = createGroundStore(), cuts = createCuts(), spikesAt = createSpikeLife(), bladesAt = createBladeLife(), joined = createJoinedScenes({ store, cuts, lifeAt, spikesAt, bladesAt });
  const now: { ahead: readonly number[]; from: number; area: number; sinceAhead: number } = { ahead: [], from: NO_AREA, area: NO_AREA, sinceAhead: 0 };

  const look = (core: CoreLightFrame, land: LandNow, time: number): void => {
    if (!land.isRoom && isLoading(core)) return;
    const here = store.find(land.key), tiles = land.tiles();
    if (here && tiles) cuts.add(store.compare(here, { ...land, tiles }), here.place.home, time);
    else if (tiles) store.build({ ...land, tiles });
  };

  const lookAhead = (core: CoreLightFrame, key: number): void => {
    if (core.submodule !== 0 || store.isBuilding() || !store.find(key)) return;
    if (now.sinceAhead === 0) now.ahead = nextLands(core).map(({ area }) => area);
    now.sinceAhead = (now.sinceAhead + 1) % LOOK_AHEAD_FRAMES;
    const next = now.ahead.find((area) => !store.find(area));
    if (next === undefined) return;
    const tiles = shownTiles(core.nextTiles(next));
    if (tiles) store.build({ key: next, isRoom: false, home: areaHome(next), tiles });
    else now.ahead = now.ahead.filter((area) => area !== next);
  };

  return {
    rest: () => {
      store.clear();
      Object.assign(now, { ahead: [], from: NO_AREA, sinceAhead: 0 });
      joined.rest();
    },
    isLeftAlone: () => LEFT_ALONE.has(now.area),
    follow: (wanted) => {
      now.area = outdoorsAt(wanted.core);
      if (isPreparing()) return joined.prepare(wanted);
      const { core, colors, parts, isStill, left, top, time } = wanted, land = canShow(wanted) ? landNow(core) : null;
      if (!land) return null;
      const all = joined.follow(wanted, land);
      if (all) return all;
      if (core.submodule === 0 && now.from !== land.key) Object.assign(now, { ahead: [], from: land.key, sinceAhead: 0 });
      store.take(parts);
      store.keep([land.key, now.from, ...now.ahead]);
      if (store.isBuilding()) store.goOn();
      else look(core, land, time);
      lookAhead(core, land.key);
      const places = store.places();
      const shown = places.filter((place) => place.key === land.key || (core.submodule !== 0 && (place.key >= ROOM_KEYS) === land.isRoom && inView(place, wanted)));
      return {
        shown, ahead: now.ahead.flatMap((key) => places.filter((place) => place.key === key && !shown.includes(place))), mask: core.mask, colors, left, top, time, isStill, cuts: cuts.at(time), ...lifeAt(wanted),
        spikes: spikesAt(wanted, shown), blades: bladesAt(wanted, shown.find(({ key }) => key === land.key)),
        shade: shadeOf(wanted),
      };
    },
  };
};

export { createLiveGround };
