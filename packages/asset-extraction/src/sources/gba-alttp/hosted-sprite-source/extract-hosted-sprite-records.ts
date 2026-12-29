/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  DAMAGE_CLASSES_PER_TYPE, DAMAGE_CLASS_TABLE, HOSTED_SPRITE_TYPES, PROPERTY_TABLES,
} from './hosted-sprite-source.constants';

const extractHostedSpriteRecords = (rom: GbaRomReader): Buffer[] => HOSTED_SPRITE_TYPES.map(type => Buffer.from([
  type,
  ...PROPERTY_TABLES.map(table => rom.romByte(table + type)),
  ...rom.romSlice(DAMAGE_CLASS_TABLE + type * DAMAGE_CLASSES_PER_TYPE, DAMAGE_CLASSES_PER_TYPE),
]));

export { extractHostedSpriteRecords };
