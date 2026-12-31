/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { ToneInstrument } from './tone-source.type';
import { SAMPLE_DATA } from './tone-source.constants';

const readToneSample = (rom: GbaRomReader, sample: number): Pick<ToneInstrument, 'sample' | 'rate' | 'loopStart' | 'loopEnd'> => ({
  sample: rom.romSlice(sample + SAMPLE_DATA, rom.romUint32(sample)),
  rate: rom.romUint32(sample + 4),
  loopStart: rom.romUint32(sample + 8),
  loopEnd: rom.romUint32(sample + 12),
});

export { readToneSample };
