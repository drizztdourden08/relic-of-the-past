/* @layer bridge-wasm @kind logic */
import type { MasterAudioTarget } from '../../audio-volume';
import { loopOf } from './loop-of';
import { BED_IDS } from './rain-sound.constants';
import type { Bed, BedNodes } from './rain-sound.type';

const startBed = ({ ctx, node }: MasterAudioTarget, bed: Bed): BedNodes | null => {
  const buffer = loopOf(ctx, BED_IDS[bed]);
  if (!buffer) return null;
  const source = ctx.createBufferSource(), gain = ctx.createGain();
  source.buffer = buffer;
  source.loop = true;
  gain.gain.value = 0;
  source.connect(gain).connect(node);
  source.start();
  return { source, gain };
};

export { startBed };
