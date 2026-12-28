/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { ToneEnvelopeStep, ToneInstrument } from './tone-source.type';
import { ENVELOPE_END, INSTRUMENTS, INSTRUMENT_SAMPLE, SAMPLES, SAMPLE_DATA } from './tone-source.constants';

const readEnvelope = (rom: GbaRomReader, address: number): ToneEnvelopeStep[] => {
  const steps: ToneEnvelopeStep[] = [];
  for (let row = address; rom.romWord(row) !== ENVELOPE_END; row += 4) {
    steps.push({ frames: rom.romWord(row), target: rom.romWord(row + 2) });
  }
  return steps;
};

const readToneInstrument = (rom: GbaRomReader, program: number): ToneInstrument => {
  const at = INSTRUMENTS + rom.romWord(INSTRUMENTS + program * 2);
  if (rom.romByte(at) !== INSTRUMENT_SAMPLE) throw new Error(`Instrument ${program} does not play a sample`);
  const sample = SAMPLES + rom.romUint32(SAMPLES + rom.romWord(at + 2) * 4);
  return {
    sample: rom.romSlice(sample + SAMPLE_DATA, rom.romUint32(sample)),
    rate: rom.romUint32(sample + 4),
    loopStart: rom.romUint32(sample + 8),
    loopEnd: rom.romUint32(sample + 12),
    envelope: readEnvelope(rom, INSTRUMENTS + rom.romWord(at + 4)),
    release: rom.romByte(at + 6),
    nativeKey: rom.romByte(at + 7),
  };
};

export { readToneInstrument };
