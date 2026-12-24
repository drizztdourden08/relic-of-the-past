/* @layer bridge-wasm @kind logic */
import { fieldById, fieldChange } from '@rotp/game-core';
import type { WarnBlock } from '@rotp/game-core';
import type { LinkedRule } from './linked-rule.type';
import { ABOVE_CAPACITY, CLEAR_LABEL_KEY, HEALTH_CAPACITY_OFFSET, HEALTH_FIELD_ID } from './linked-rules.constants';

const warn: WarnBlock = (block) => {
  const field = fieldById(HEALTH_FIELD_ID);
  if (field === null) return [];
  const health = block[field.offset] ?? 0;
  const capacity = block[HEALTH_CAPACITY_OFFSET] ?? 0;
  if (health <= capacity) return [];
  const clear = fieldChange(block, field, capacity, CLEAR_LABEL_KEY);
  return [{ fieldId: field.id, offset: field.offset, code: ABOVE_CAPACITY, args: { value: health, capacity }, clear }];
};

const healthRule: LinkedRule = { id: 'health', warn };

export { healthRule };
