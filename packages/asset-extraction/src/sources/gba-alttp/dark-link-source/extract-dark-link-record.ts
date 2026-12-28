/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  DARK_LINK_TABLES, DARK_LINK_TABLES_END, FOUR_SWORDS_TABLES, FOUR_SWORDS_TABLES_END,
} from './dark-link-source.constants';

const extractDarkLinkRecord = (rom: GbaRomReader): Buffer => Buffer.concat([
  rom.romSlice(DARK_LINK_TABLES, DARK_LINK_TABLES_END - DARK_LINK_TABLES),
  rom.romSlice(FOUR_SWORDS_TABLES, FOUR_SWORDS_TABLES_END - FOUR_SWORDS_TABLES),
]);

export { extractDarkLinkRecord };
