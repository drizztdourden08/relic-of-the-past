/* @layer bridge-wasm @kind logic */
import { isPreparing, joinsLands } from '../../fluid/place-tiles';
import { nextLands } from '../../next-land';
import type { NextLand } from '../../next-land';
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { areaHome } from '../../shadow-casting/live-scene/area-home';
import { joinsRooms } from '../../shadow-casting/live-scene/joined-rooms';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { LANDS_AHEAD, LOOK_AHEAD_FRAMES, NO_AREA } from '../../shadow-casting/live-scene/live-scene.constants';
import { createCuts } from '../ground-cuts';
import { NO_SHADE, shadeAt } from '../ground-shade';
import type { GroundScene } from '../ground-renderer';
import type { GroundParts } from '../ground-surfaces';
import { createGroundLife } from './create-ground-life';
import { createBladeLife } from './create-blade-life';
import { createSpikeLife } from './create-spike-life';
import { createGroundStore } from './create-ground-store';
import { createJoinedRoomGround } from './create-joined-room-ground';
import { createJoinedGround } from './create-joined-ground';
import { landNow } from './land-now';
import { ENTRY_BYTES, LEFT_ALONE, ROOM_KEYS } from './live-ground.constants';
import type { GroundLook, LandNow, LiveGround } from './live-ground.type';
import { shownTiles } from './shown-tiles';

const outdoorsAt = ({ room, area }: CoreLightFrame): number => (room ? NO_AREA : area);

const showsAny = ({ hasGrass, hasStone, hasFloors, hasWalls, hasSpikes }: GroundParts, isRoom: boolean): boolean => hasWalls || (isRoom ? hasFloors || hasSpikes : hasGrass || hasStone);

const canShow = ({ core, colors, parts }: GroundLook): boolean =>
  core.isFresh && showsAny(parts, core.room !== null) && !LEFT_ALONE.has(outdoorsAt(core)) && colors.entries.length === core.mask.width * core.mask.height * ENTRY_BYTES;

const createLiveGround = (): LiveGround => {
  const lifeAt = createGroundLife(), store = createGroundStore(), cuts = createCuts(), joined = createJoinedGround(), rooms = createJoinedRoomGround(), spikesAt = createSpikeLife(), bladesAt = createBladeLife();
  const now: { ahead: readonly NextLand[]; from: number; area: number; sinceAhead: number } = { ahead: [], from: NO_AREA, area: NO_AREA, sinceAhead: 0 };

  const look = (core: CoreLightFrame, land: LandNow, time: number): void => {
    if (!land.isRoom && isLoading(core)) return;
    const here = store.find(land.key), tiles = land.tiles();
    if (here && tiles) cuts.add(store.compare(here, { ...land, tiles }), here.place.home, time);
    else if (tiles) store.build({ ...land, tiles });
  };

  const lookAhead = (core: CoreLightFrame): void => {
    if (core.submodule !== 0 || store.isBuilding() || !store.find(core.area)) return;
    now.sinceAhead = (now.sinceAhead + 1) % LOOK_AHEAD_FRAMES;
    if (now.sinceAhead !== 0) return;
    now.ahead = nextLands(core).slice(0, LANDS_AHEAD);
    const next = now.ahead.find(({ area }) => !store.find(area)), tiles = shownTiles(next?.tiles() ?? null);
    if (next && tiles) store.build({ key: next.area, isRoom: false, home: areaHome(next.area), tiles });
  };

  const joinedScene = (wanted: GroundLook): GroundScene => {
    const { core: { mask, area }, colors, hasShades, project, hour, isStill, left, top, time } = wanted, { joined: land, cut, home } = joined.follow(wanted);
    cuts.add(cut, home, time);
    return { joined: land, spikes: null, blades: null, shown: [], ahead: [], mask, colors, left, top, time, isStill, cuts: cuts.at(time), ...lifeAt(wanted), shade: hasShades ? shadeAt(project, area, hour) : NO_SHADE };
  };

  return {
    rest: () => {
      store.clear();
      joined.rest();
      rooms.rest();
    },
    isLeftAlone: () => LEFT_ALONE.has(now.area),
    follow: (wanted) => {
      now.area = outdoorsAt(wanted.core);
      if (isPreparing()) {
        joined.prepare(wanted);
        return null;
      }
      const { core, colors, parts, hasShades, project, hour, isStill, left, top, time } = wanted, land = canShow(wanted) ? landNow(core) : null;
      if (!land) return null;
      if (!land.isRoom && joinsLands(core.mainModule, joined.isShown())) return joinedScene(wanted);
      if (land.isRoom && joinsRooms()) {
        const all = rooms.follow(wanted);
        return {
          joined: all, shown: [], ahead: [], mask: core.mask, colors, left, top, time, isStill, cuts: cuts.at(time), ...lifeAt(wanted), shade: NO_SHADE,
          spikes: spikesAt(wanted, all.parts), blades: bladesAt(wanted, all.parts.find(({ key }) => key === land.key)),
        };
      }
      rooms.rest();
      joined.rest();
      if (land.isRoom) now.ahead = [];
      if (core.submodule === 0) now.from = land.key;
      const ahead = now.ahead.map(({ area }) => area);
      store.take(parts);
      store.keep([land.key, now.from, ...ahead]);
      if (store.isBuilding()) store.goOn();
      else look(core, land, time);
      if (!land.isRoom) lookAhead(core);
      const places = store.places().filter(({ key }) => (key >= ROOM_KEYS) === land.isRoom);
      const shown = places.filter(({ key }) => key === land.key || core.submodule !== 0);
      return {
        shown, ahead: places.filter(({ key }) => ahead.includes(key)), mask: core.mask, colors, left, top, time, isStill, cuts: cuts.at(time), ...lifeAt(wanted),
        spikes: spikesAt(wanted, shown), blades: bladesAt(wanted, shown.find(({ key }) => key === land.key)),
        shade: land.isRoom || !hasShades ? NO_SHADE : shadeAt(project, core.area, hour),
      };
    },
  };
};

export { createLiveGround };
