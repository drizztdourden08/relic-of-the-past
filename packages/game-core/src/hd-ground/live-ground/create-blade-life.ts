/* @layer bridge-wasm @kind logic */
import type { GroundPlace } from '../ground-bake';
import { createOwnerMend, createTrapWatch } from '../ground-blades';
import type { BladeScene } from '../ground-blades';
import { createSpikeLamps, linkLamp } from '../ground-spikes';
import { ROOM_MODULE } from './live-ground.constants';
import type { GroundLook } from './live-ground.type';

const createBladeLife = (): ((look: GroundLook, place: GroundPlace | undefined) => BladeScene | null) => {
  const watchAt = createTrapWatch(), mend = createOwnerMend(), lampsIn = createSpikeLamps();
  return ({ core, parts, project, left, top, time }, place) => {
    const { room, mask, mainModule, submodule } = core;
    if (!room || !place || !parts.hasSpikes) return null;
    const view = [Math.floor(left - place.home[0]), Math.floor(top - place.home[1])] as const, found = watchAt({ core, tiles: room.tiles(), view, time, isFrozen: mainModule !== ROOM_MODULE || submodule !== 0 });
    if (!found) return null;
    mend({ mask, view }, found);
    return { ...found, view, lamps: [...linkLamp(core, view), ...(project ? lampsIn(project, room) : [])] };
  };
};

export { createBladeLife };
