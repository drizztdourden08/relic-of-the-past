/* @layer bridge-wasm @kind logic */
import type { ShadowCastingProject } from '../../shadow-casting-types';
import type { CoreRoom } from '../../shadow-casting/core-frame';
import { roomSources } from '../../shadow-casting/live-scene/room-sources';
import { roomLamps } from '../../shadow-casting/room-scene/room-lamps';
import type { SpikeLamp } from './ground-spikes.type';

const createSpikeLamps = (): ((project: ShadowCastingProject, room: Pick<CoreRoom, 'index' | 'isDark'>) => readonly SpikeLamp[]) => {
  const known = new Map<number, readonly SpikeLamp[]>();
  const now: { project: ShadowCastingProject | null } = { project: null };
  return (project, room) => {
    if (now.project !== project) known.clear();
    now.project = project;
    const found = known.get(room.index);
    if (found) return found;
    const { lights, kinds } = roomSources(project, room), lamps = roomLamps(lights, kinds).map(({ x, y, strength }): SpikeLamp => [x, y, strength]);
    known.set(room.index, lamps);
    return lamps;
  };
};

export { createSpikeLamps };
