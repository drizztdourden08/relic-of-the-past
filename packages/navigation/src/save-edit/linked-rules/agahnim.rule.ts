/* @layer bridge-wasm @kind logic */
import { OW_EVENT_BASE } from '@rotp/game-core';
import type { SettleLinks } from '@rotp/game-core';
import { agahnimTurn } from './agahnim-turn';
import type { LinkedRule } from './linked-rule.type';
import {
  AGAHNIM_AREA, AGAHNIM_AREA_BIT, AGAHNIM_BEATEN_STEP, AGAHNIM_LEDGER_BIT, AGAHNIM_LEDGER_OFFSET, DARK_WORLD_BIT, DARK_WORLD_OFFSET,
  STORY_OFFSET,
} from './linked-rules.constants';
import { linkedWrite } from './linked-write';

const AREA_OFFSET = OW_EVENT_BASE + AGAHNIM_AREA;

const settle: SettleLinks = (block, writes) => {
  const beaten = agahnimTurn(writes);
  if (beaten === null) return [];
  const step = block[STORY_OFFSET] ?? 0;
  const withBit = (offset: number, bit: number): number => {
    const byte = block[offset] ?? 0;
    return beaten ? byte | bit : byte & ~bit;
  };
  return [
    ...linkedWrite(block, writes, STORY_OFFSET, beaten ? Math.max(step, AGAHNIM_BEATEN_STEP) : Math.min(step, AGAHNIM_BEATEN_STEP - 1)),
    ...linkedWrite(block, writes, AGAHNIM_LEDGER_OFFSET, withBit(AGAHNIM_LEDGER_OFFSET, AGAHNIM_LEDGER_BIT)),
    ...linkedWrite(block, writes, AREA_OFFSET, withBit(AREA_OFFSET, AGAHNIM_AREA_BIT)),
    ...linkedWrite(block, writes, DARK_WORLD_OFFSET, withBit(DARK_WORLD_OFFSET, DARK_WORLD_BIT)),
  ];
};

const agahnimRule: LinkedRule = { id: 'agahnim', settle };

export { agahnimRule };
