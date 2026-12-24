/* @layer bridge-wasm @kind logic */
import { fieldById, fieldChange, readField } from '@rotp/game-core';
import type { SaveWarning, WarnBlock } from '@rotp/game-core';
import { ARROW_LIMIT, BOMB_LIMIT } from './capacity-limits.constants';
import { capacityOf } from './capacity-of';
import type { CapacityLimit, LinkedRule } from './linked-rule.type';
import { ABOVE_CAPACITY, CLEAR_LABEL_KEY } from './linked-rules.constants';

const aboveLimit = (block: Uint8Array, limit: CapacityLimit): SaveWarning[] => {
  const field = fieldById(limit.fieldId);
  if (field === null) return [];
  const value = readField(block, field);
  const capacity = capacityOf(block, limit);
  if (value <= capacity) return [];
  const clear = fieldChange(block, field, capacity, CLEAR_LABEL_KEY);
  return [{ fieldId: field.id, offset: field.offset, code: ABOVE_CAPACITY, args: { value, capacity }, clear }];
};

const warn: WarnBlock = (block) => [BOMB_LIMIT, ARROW_LIMIT].flatMap((limit) => aboveLimit(block, limit));

const capacityRule: LinkedRule = { id: 'capacity', warn };

export { capacityRule };
