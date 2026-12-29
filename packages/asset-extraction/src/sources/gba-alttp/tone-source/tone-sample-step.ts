/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { ToneInstrument, ToneNote } from './tone-source.type';
import { MIX_RATE, PITCH_LAST, PITCH_NATIVE, PITCH_TABLE } from './tone-source.constants';

const pitchOf = (rom: GbaRomReader, nativeKey: number, key: number): number => {
  const index = Math.min(PITCH_LAST, Math.max(0, key + PITCH_NATIVE - nativeKey));
  return rom.romUint32(PITCH_TABLE + index * 4);
};

const toneSampleStep = (rom: GbaRomReader, instrument: ToneInstrument, note: ToneNote, frame: number): number => {
  const { rate, nativeKey } = instrument;
  let pitch = pitchOf(rom, nativeKey, note.key);
  const steps = frame - note.frame + 1;
  if (note.slide && steps < note.slide.frames) {
    const from = pitchOf(rom, nativeKey, note.slide.fromKey);
    pitch = from + Math.trunc((pitch - from) / note.slide.frames) * steps;
  }
  return Math.floor(((pitch >> 2) * rate) / MIX_RATE) >> 5;
};

export { toneSampleStep };
