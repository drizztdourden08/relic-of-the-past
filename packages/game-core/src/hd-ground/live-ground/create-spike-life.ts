/* @layer bridge-wasm @kind logic */
import type { GroundPlace } from '../ground-bake';
import { createSpikeBeat, createSpikeLamps, linkLamp } from '../ground-spikes';
import type { SpikeLamp, SpikeScene } from '../ground-spikes';
import { ROOM_KEYS } from './live-ground.constants';
import type { GroundLook } from './live-ground.type';

const createSpikeLife = (): ((look: GroundLook, shown: readonly GroundPlace[]) => SpikeScene | null) => {
  const beatAt = createSpikeBeat(), lampsIn = createSpikeLamps();
  return ({ core, project, left, top, time }, shown) => {
    const { room } = core, places = shown.filter(({ ground }) => ground.hasSpikes);
    if (!room || places.length === 0) return null;
    const lampsOf = ({ key, home }: GroundPlace): readonly SpikeLamp[] =>
      [...linkLamp(core, [left - home[0], top - home[1]]), ...(project ? lampsIn(project, { index: key - ROOM_KEYS, isDark: room.isDark }) : [])];
    return { beat: beatAt({ tiles: room.tiles(), time }), lamps: new Map(places.map((place) => [place.key, lampsOf(place)])) };
  };
};

export { createSpikeLife };
