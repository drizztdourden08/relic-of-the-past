/* @layer bridge-wasm @kind logic */
import { OW_EVENT_BASE } from '@rotp/game-core';
import type { SettleLinks } from '@rotp/game-core';
import type { LinkedRule } from './linked-rule.type';
import { AGAHNIM_AREA, AGAHNIM_AREA_BIT, AGAHNIM_BEATEN_STEP, DARK_WORLD_BIT, DARK_WORLD_OFFSET, STORY_OFFSET } from './linked-rules.constants';
import { linkedWrite } from './linked-write';

/**
 * Beating Agahnim in the castle tower: the game sets the story step to 3, sets the
 * castle area's bit and flips the world byte in the same breath (dungeon.c, the exit
 * from room 0x20). A draft that raises the story step to 3 gets the other two.
 */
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
