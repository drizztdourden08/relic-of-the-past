/* @layer bridge-wasm @kind logic */
import { fieldById, fieldChange } from '@rotp/game-core';
import type { WarnBlock } from '@rotp/game-core';
import type { LinkedRule } from './linked-rule.type';
import { HEALTH_ABOVE_CAPACITY, HEALTH_CAPACITY_OFFSET, HEALTH_FIELD_ID, LOWER_HEALTH_LABEL_KEY } from './linked-rules.constants';

/** Health over the heart containers the file holds. The warning offers to lower it to the capacity. */
const warn: WarnBlock = (block) => {
  const field = fieldById(HEALTH_FIELD_ID);
  if (field === null) return [];
  const health = block[field.offset] ?? 0;
  const capacity = block[HEALTH_CAPACITY_OFFSET] ?? 0;
  if (health <= capacity) return [];
  const clear = fieldChange(block, field, capacity, LOWER_HEALTH_LABEL_KEY);
  return [{ fieldId: field.id, offset: field.offset, code: HEALTH_ABOVE_CAPACITY, args: { value: health, capacity }, clear }];
};

const healthRule: LinkedRule = { id: 'health', warn };

export { healthRule };
