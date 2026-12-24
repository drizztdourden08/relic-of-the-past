/* @layer bridge-wasm @kind logic */
import type { SettleLinks } from '@rotp/game-core';
import { byteChange } from './byte-change';
import type { LinkedRule } from './linked-rule.type';
import { linkedWrite } from './linked-write';
import { FOLLOWER_OFFSET, OLD_MAN_FOLLOWER, OLD_MAN_START, SANCTUARY_START, START_OFFSET } from './story-state.constants';

const settle: SettleLinks = (block, writes) => {
  const { before, after } = byteChange(block, writes, FOLLOWER_OFFSET);
  if (before === after) return [];
  if (after === OLD_MAN_FOLLOWER) return linkedWrite(block, writes, START_OFFSET, OLD_MAN_START);
  const leftBehind = before === OLD_MAN_FOLLOWER && block[START_OFFSET] === OLD_MAN_START;
  return leftBehind ? linkedWrite(block, writes, START_OFFSET, SANCTUARY_START) : [];
};

const oldManRule: LinkedRule = { id: 'old-man', settle };

export { oldManRule };
