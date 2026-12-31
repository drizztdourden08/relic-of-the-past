/* @layer bridge-wasm @kind logic */
import { decodeTile, tileHash } from '../../shadow-casting/area-tiles';
import { FIELD_TILE, SPIKE_PICTURES, SPIKE_STEPS, STEP_MS } from './ground-spikes.constants';
import type { BeatWanted } from './ground-spikes.type';

const createSpikeBeat = (): ((wanted: BeatWanted) => number) => {
  const now = { step: 0, since: 0, lasts: STEP_MS };
  return ({ tiles: { vram, tileBase }, time }) => {
    const step = SPIKE_PICTURES.get(tileHash(decodeTile(vram, tileBase, FIELD_TILE))) ?? now.step;
    if (step !== now.step) {
      if (step === (now.step + 1) % SPIKE_STEPS) now.lasts = Math.min(STEP_MS * SPIKE_STEPS, Math.max(1, time - now.since));
      now.step = step;
      now.since = time;
    }
    return (now.step + Math.min(1, (time - now.since) / now.lasts)) / SPIKE_STEPS;
  };
};

export { createSpikeBeat };
