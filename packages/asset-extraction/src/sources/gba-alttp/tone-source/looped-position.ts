/* @layer shared-asset-extraction @kind logic */
import type { ToneInstrument } from './tone-source.type';
import { SAMPLE_ENDED } from './tone-source.constants';

const loopedPosition = ({ sample, loopStart, loopEnd }: ToneInstrument, position: number): number => {
  const end = loopEnd === 0 ? sample.length : loopEnd;
  if (position >> 8 < end) return position;
  return loopEnd === 0 ? SAMPLE_ENDED : position - ((loopEnd - loopStart) << 8);
};

export { loopedPosition };
