/* @layer bridge-wasm @kind logic */
import { BYTE_WIDTH, HEX_RADIX, WORD_WIDTH } from './save-fields.constants';
import type { FieldFamilySpec, SaveField } from './save-field.type';

const memberLabel = (index: number, hexDigits: number | undefined): string | number => (
  hexDigits === undefined ? index + 1 : `0x${index.toString(HEX_RADIX).padStart(hexDigits, '0')}`
);

const fieldFamily = ({ id, group, owner, nameKey, base, count, bits = false, wide, hexDigits }: FieldFamilySpec): SaveField[] => (
  Array.from({ length: count }, (_, index) => ({
    id: `${id}.${index}`,
    group,
    kind: wide ? 'u16' as const : 'u8' as const,
    bits,
    offset: base + index * (wide ? WORD_WIDTH : BYTE_WIDTH),
    owner,
    nameKey,
    nameArgs: { n: memberLabel(index, hexDigits) },
  }))
);

export { fieldFamily };
