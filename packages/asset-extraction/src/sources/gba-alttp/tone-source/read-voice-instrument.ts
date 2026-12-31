/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { ToneInstrument } from './tone-source.type';
import { readToneSample } from './read-tone-sample';
import { FULL_ENVELOPE, VOICE_SAMPLES } from './tone-source.constants';

const readVoiceInstrument = (rom: GbaRomReader, key: number): ToneInstrument => ({
  ...readToneSample(rom, VOICE_SAMPLES + rom.romUint32(VOICE_SAMPLES + key * 4)),
  envelope: [{ frames: 1, target: FULL_ENVELOPE }],
  release: 0,
  nativeKey: key,
});

export { readVoiceInstrument };
