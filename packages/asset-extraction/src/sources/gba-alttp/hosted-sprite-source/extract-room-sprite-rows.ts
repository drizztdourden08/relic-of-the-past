/* @layer shared-asset-extraction @kind logic */
import type { GbaRomReader } from '../../../rom/gba-rom';
import {
  DAMAGE_CLASSES_PER_TYPE, DAMAGE_CLASS_TABLE, PROPERTY_TABLES, SAME_DAMAGE_CLASS,
} from './hosted-sprite-source.constants';

const changedDamageClasses = (rom: GbaRomReader, engineClasses: readonly number[], type: number): number[] => {
  const first = type * DAMAGE_CLASSES_PER_TYPE;
  return [...rom.romSlice(DAMAGE_CLASS_TABLE + first, DAMAGE_CLASSES_PER_TYPE)]
    .map((damageClass, index) => (damageClass === engineClasses[first + index] ? SAME_DAMAGE_CLASS : damageClass));
};

const extractRoomSpriteRows = (rom: GbaRomReader, engineClasses: readonly number[], types: readonly number[]): Buffer[] =>
  types.map(type => Buffer.from([
    type,
    ...PROPERTY_TABLES.map(table => rom.romByte(table + type)),
    ...changedDamageClasses(rom, engineClasses, type),
  ]));

export { extractRoomSpriteRows };
