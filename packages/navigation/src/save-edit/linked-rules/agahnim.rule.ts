/* @layer bridge-wasm @kind logic */
import { OW_EVENT_BASE } from '@rotp/game-core';
import type { SettleLinks } from '@rotp/game-core';
import type { LinkedRule } from './linked-rule.type';
import { AGAHNIM_AREA, AGAHNIM_AREA_BIT, AGAHNIM_BEATEN_STEP, DARK_WORLD_BIT, DARK_WORLD_OFFSET, STORY_OFFSET } from './linked-rules.constants';
import { linkedWrite } from './linked-write';

const settle: SettleLinks = (block, writes) => {
  const step = writes.find(({ offset }) => offset === STORY_OFFSET);
  if (step === undefined || step.before >= AGAHNIM_BEATEN_STEP || step.after !== AGAHNIM_BEATEN_STEP) return [];
  const areaOffset = OW_EVENT_BASE + AGAHNIM_AREA;
  return [
    ...linkedWrite(block, writes, areaOffset, (block[areaOffset] ?? 0) | AGAHNIM_AREA_BIT),
    ...linkedWrite(block, writes, DARK_WORLD_OFFSET, (block[DARK_WORLD_OFFSET] ?? 0) ^ DARK_WORLD_BIT),
  ];
};

const agahnimRule: LinkedRule = { id: 'agahnim', settle };

export { agahnimRule };
