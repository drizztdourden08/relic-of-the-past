/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import { renderTone } from './render-tone';
import { MIX_RATE, SOUND_BYTES, SOUND_PANNED_BYTE, SOUND_TABLE, TONES } from './tone-source.constants';

const extractTones = (rom: GbaRomReader): Buffer[] => TONES.map(({ sound, song }) => {
  const samples = renderTone(rom, song);
  const record = Buffer.alloc(4 + samples.length * 2);
  record.writeUInt8(sound, 0);
  record.writeUInt8(rom.romByte(SOUND_TABLE + sound * SOUND_BYTES + SOUND_PANNED_BYTE), 1);
  record.writeUInt16LE(MIX_RATE, 2);
  for (const [index, value] of samples.entries()) record.writeInt16LE(value, 4 + index * 2);
  return record;
});

export { extractTones };
