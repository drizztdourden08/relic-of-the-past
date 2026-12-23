/* @layer bridge-wasm @kind logic */
import { readCell } from './read-cell';
import type { SaveField } from './save-field.type';

const readField = (block: Uint8Array, field: SaveField): number => {
  const cell = readCell(block, field);
  if (field.kind !== 'flag') return cell;
  return (cell & (field.mask ?? 0)) === 0 ? 0 : 1;
};

export { readField };
