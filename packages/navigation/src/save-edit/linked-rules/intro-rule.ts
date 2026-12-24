/* @layer bridge-wasm @kind logic */
import type { SettleLinks } from '@rotp/game-core';
import { byteChange } from './byte-change';
import { flagsAtStep } from './flags-at-step';
import type { LinkedRule } from './linked-rule.type';
import { STORY_OFFSET } from './linked-rules.constants';
import { stepForFlags } from './step-for-flags';
import { storyStartWrites } from './story-start-writes';
import { FLAGS_OFFSET, UNCLE_LEFT, UNCLE_MET, ZELDA_BROUGHT } from './story-state.constants';

const settle: SettleLinks = (block, writes) => {
  const step = byteChange(block, writes, STORY_OFFSET);
  const flags = byteChange(block, writes, FLAGS_OFFSET);
  const moved = stepForFlags(step.after, flags);
  const gained = flags.after & ~flags.before & (UNCLE_MET | ZELDA_BROUGHT);
  const follows = moved !== step.before || gained !== 0;
  const wokeUndone = (flags.before & ~flags.after & UNCLE_LEFT) !== 0;
  if (!follows && !wokeUndone) return [];
  const nextFlags = follows ? flagsAtStep(moved, flags.after) : flags.after;
  return [
    { offset: STORY_OFFSET, before: step.after, after: moved },
    { offset: FLAGS_OFFSET, before: flags.after, after: nextFlags },
    ...storyStartWrites(block, writes, { before: step.before, after: moved }, nextFlags),
  ];
};

const introRule: LinkedRule = { id: 'intro', settle };

export { introRule };
