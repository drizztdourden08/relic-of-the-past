/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { NO_AREA, PAUSE_MODULE } from '../../shadow-casting/live-scene/live-scene.constants';
import { createCuts } from '../ground-cuts';
import { NO_SHADE, shadeAt } from '../ground-shade';
import type { GroundPlace } from '../ground-bake';
import type { GroundParts } from '../ground-surfaces';
import { createGroundAhead } from './create-ground-ahead';
import { createGroundLife } from './create-ground-life';
import { createBladeLife } from './create-blade-life';
import { createSpikeLife } from './create-spike-life';
import { createGroundStore } from './create-ground-store';
import { landNow } from './land-now';
import { ENTRY_BYTES, LEFT_ALONE, ROOM_KEYS, STEP_BUDGET_MS, UNSEEN_BUDGET_MS } from './live-ground.constants';
import type { GroundLook, LandNow, LiveGround } from './live-ground.type';

const outdoorsAt = ({ room, area }: CoreLightFrame): number => (room ? NO_AREA : area);

const showsAny = ({ hasGrass, hasStone, hasFloors, hasWalls, hasSpikes }: GroundParts, isRoom: boolean): boolean => hasWalls || (isRoom ? hasFloors || hasSpikes : hasGrass || hasStone);

const canShow = ({ core, colors, parts }: GroundLook): boolean =>
  core.isFresh && showsAny(parts, core.room !== null) && !LEFT_ALONE.has(outdoorsAt(core)) && colors.entries.length === core.mask.width * core.mask.height * ENTRY_BYTES;

const createLiveGround = (): LiveGround => {
  const store = createGroundStore(), ahead = createGroundAhead(store), lifeAt = createGroundLife(), cuts = createCuts(), spikesAt = createSpikeLife(), bladesAt = createBladeLife();
  const now = { from: NO_AREA, area: NO_AREA };

  const look = (core: CoreLightFrame, land: LandNow, time: number): void => {
    if (!land.isRoom && isLoading(core)) return;
    const here = store.find(land.key), tiles = land.tiles();
    if (here && tiles) cuts.add(store.compare(here, { ...land, tiles }), here.place.home, time);
    else if (tiles) store.build({ ...land, tiles });
  };

  const coming = (): readonly GroundPlace[] => store.places().filter(({ key }) => ahead.keys().includes(key));

  const goOnUnseen = (core: CoreLightFrame): void => {
    if (store.isBuilding()) store.goOn(core.room ? STEP_BUDGET_MS : UNSEEN_BUDGET_MS);
    ahead.look(core);
  };

  const move = (core: CoreLightFrame, land: LandNow): void => {
    if (land.isRoom && land.key !== now.from) ahead.forget();
    if (core.submodule === 0) now.from = land.key;
    store.keep([land.key, now.from, ...ahead.keys()]);
  };

  return {
    rest: () => {
      ahead.forget();
      store.clear();
    },
    coming,
    isLeftAlone: () => LEFT_ALONE.has(now.area),
    follow: (wanted) => {
      now.area = outdoorsAt(wanted.core);
      const { core, colors, parts, hasShades, project, hour, isStill, left, top, time } = wanted, land = canShow(wanted) ? landNow(core) : null, isUnseen = core.mainModule === PAUSE_MODULE;
      store.take(parts);
      if (!land) {
        goOnUnseen(core);
        return null;
      }
      move(core, land);
      if (store.isBuilding()) store.goOn(isUnseen ? UNSEEN_BUDGET_MS : STEP_BUDGET_MS);
      else look(core, land, time);
      if (store.find(land.key)) ahead.look(core);
      const places = store.places().filter(({ key }) => (key >= ROOM_KEYS) === land.isRoom);
      const shown = places.filter(({ key }) => key === land.key || core.submodule !== 0);
      return {
        shown, ahead: coming(), isUnseen, mask: core.mask, colors, left, top, time, isStill, cuts: cuts.at(time), ...lifeAt(wanted),
        spikes: spikesAt(wanted, shown), blades: bladesAt(wanted, shown.find(({ key }) => key === land.key)),
        shade: land.isRoom || !hasShades ? NO_SHADE : shadeAt(project, core.area, hour),
      };
    },
  };
};

export { createLiveGround };
