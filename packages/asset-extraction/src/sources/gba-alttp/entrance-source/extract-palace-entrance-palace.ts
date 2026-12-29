/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  ENTRANCE_RECORDS, ENTRANCE_RECORD_BYTES, ENTRANCE_RECORD_PALACE, PALACE_ENTRANCE,
} from './entrance-source.constants';

const extractPalaceEntrancePalace = (rom: GbaRomReader): number =>
  rom.romByte(ENTRANCE_RECORDS + PALACE_ENTRANCE * ENTRANCE_RECORD_BYTES + ENTRANCE_RECORD_PALACE);

export { extractPalaceEntrancePalace };
