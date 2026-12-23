/* @layer bridge-wasm @kind logic */
import { ALL_SAVE_FIELDS, newFileBlock, readField, writeField } from '@rotp/game-core';
import type { SaveField } from '@rotp/game-core';
import { applyWrites } from '../writers';
import { DEATHS_FIELD, IDENTITY_GROUPS, PLACEHOLDER_NAME } from './presets.constants';
import type { PresetStart } from './preset.type';

const isKept = (start: PresetStart) => ({ id, group }: SaveField): boolean => (
  IDENTITY_GROUPS.includes(group) || (start === 'empty-kept' && (group === 'counter' || DEATHS_FIELD.test(id)))
);

const startBlock = (block: Uint8Array, start: PresetStart): Uint8Array => {
  const fresh = start === 'file' ? null : newFileBlock(PLACEHOLDER_NAME);
  if (fresh === null) return block.slice();
  for (const field of ALL_SAVE_FIELDS.filter(isKept(start))) applyWrites(fresh, writeField(fresh, field, readField(block, field)));
  return fresh;
};

export { startBlock };
