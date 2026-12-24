/* @layer bridge-wasm @kind logic */
import { fieldById, fieldChange } from '@rotp/game-core';
import type { WarnBlock } from '@rotp/game-core';
import { BIT_INDEX_MASK, BIT_INDEX_SHIFT } from '../writers/writers.constants';
import { FOLLOWER_EVENTS } from './follower-events.constants';
import type { LinkedRule } from './linked-rule.type';
import { CLEAR_LABEL_KEY, FOLLOWER_WITHOUT_EVENT, LEDGER_FIELD_PREFIX } from './linked-rules.constants';
import { FOLLOWER_FIELD_ID, FOLLOWER_OFFSET } from './story-state.constants';

const warn: WarnBlock = (block) => {
  const event = FOLLOWER_EVENTS.get(block[FOLLOWER_OFFSET] ?? 0);
  if (event === undefined) return [];
  const ledger = fieldById(`${LEDGER_FIELD_PREFIX}${event.eventBit >> BIT_INDEX_SHIFT}`);
  if (ledger === null) return [];
  const byte = block[ledger.offset] ?? 0;
  const bit = 1 << (event.eventBit & BIT_INDEX_MASK);
  if ((byte & bit) !== 0) return [];
  const clear = fieldChange(block, ledger, byte | bit, CLEAR_LABEL_KEY);
  return [{ fieldId: FOLLOWER_FIELD_ID, offset: FOLLOWER_OFFSET, code: FOLLOWER_WITHOUT_EVENT, args: { checkId: event.checkId }, clear }];
};

const followerRule: LinkedRule = { id: 'follower', warn };

export { followerRule };
