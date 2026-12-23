/* @layer bridge-wasm @kind logic */
import { OW_EVENT_BASE } from '@rotp/game-core';
import type { SettleLinks, WarnBlock } from '@rotp/game-core';
import type { LinkedRule } from './linked-rule.type';
import {
  ALL_PENDANTS, MASTER_SWORD, PEDESTAL_AREA, PEDESTAL_BIT, PEDESTAL_FIELD_ID, PENDANTS_OFFSET, SWORD_OFFSET, SWORD_WITHOUT_PENDANTS,
} from './linked-rules.constants';
import { linkedWrite } from './linked-write';

const PEDESTAL_OFFSET = OW_EVENT_BASE + PEDESTAL_AREA;

const settle: SettleLinks = (block, writes) => {
  const pull = writes.find(({ offset }) => offset === PEDESTAL_OFFSET);
  if (pull === undefined || (pull.before & PEDESTAL_BIT) !== 0 || (pull.after & PEDESTAL_BIT) === 0) return [];
  return (block[SWORD_OFFSET] ?? 0) >= MASTER_SWORD ? [] : linkedWrite(block, writes, SWORD_OFFSET, MASTER_SWORD);
};

const warn: WarnBlock = (block) => {
  const pulled = ((block[PEDESTAL_OFFSET] ?? 0) & PEDESTAL_BIT) !== 0;
  const pendants = (block[PENDANTS_OFFSET] ?? 0) & ALL_PENDANTS;
  if (!pulled || pendants === ALL_PENDANTS) return [];
  return [{ fieldId: PEDESTAL_FIELD_ID, offset: PEDESTAL_OFFSET, code: SWORD_WITHOUT_PENDANTS }];
};

const masterSwordRule: LinkedRule = { id: 'master-sword', settle, warn };

export { masterSwordRule };
