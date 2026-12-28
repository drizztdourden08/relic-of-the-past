/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import type { RomData } from '../../../rom/rom-types';
import {
  BASE_ENTRANCE_MUSIC, ENTRANCE_RECORDS, ENTRANCE_RECORD_BYTES, ENTRANCE_RECORD_MUSIC, NO_MUSIC, PALACE_ENTRANCE,
} from './entrance-source.constants';

const cartridgeMusic = (rom: GbaRomReader, entrance: number): number =>
  rom.romWord(ENTRANCE_RECORDS + entrance * ENTRANCE_RECORD_BYTES + ENTRANCE_RECORD_MUSIC);

const extractPalaceEntranceMusic = (rom: GbaRomReader, snes: RomData): number => {
  const wanted = cartridgeMusic(rom, PALACE_ENTRANCE);
  for (let entrance = 0; entrance < PALACE_ENTRANCE; entrance++) {
    if (cartridgeMusic(rom, entrance) === wanted) return snes.getByte(BASE_ENTRANCE_MUSIC + entrance);
  }
  return NO_MUSIC;
};

export { extractPalaceEntranceMusic };
