/* @layer bridge-wasm @kind logic */
import type { MasterAudioTarget } from '../../audio-volume';
import type { Bed, RainNodes } from './rain-sound.type';
import { startBed } from './start-bed';
import { stopBeds } from './stop-beds';

const bedsOn = (kept: RainNodes | null, target: MasterAudioTarget, heard: Bed | null): RainNodes => {
  const isKept = kept?.context === target.ctx;
  if (!isKept) stopBeds(kept);
  const nodes: RainNodes = isKept ? kept : { context: target.ctx, beds: { outside: null, inside: null } };
  if (heard) nodes.beds[heard] ??= startBed(target, heard);
  return nodes;
};

export { bedsOn };
