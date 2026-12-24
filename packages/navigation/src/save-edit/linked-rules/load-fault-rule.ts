/* @layer bridge-wasm @kind logic */
import type { WarnBlock } from '@rotp/game-core';
import type { LinkedRule } from './linked-rule.type';
import { LOAD_FAULTS, REPAIR_LABEL_KEY } from './load-faults.constants';
import { storyBytes } from './story-bytes';

const warn: WarnBlock = (block) => {
  const story = storyBytes(block);
  return LOAD_FAULTS.filter(({ holds }) => holds(story)).map(({ code, fieldId, offset, repair }) => ({
    fieldId,
    offset,
    code,
    args: { value: block[offset] ?? 0 },
    clear: { cause: 'edit', labelKey: REPAIR_LABEL_KEY, writes: [...repair(story)] },
  }));
};

const loadFaultRule: LinkedRule = { id: 'load-fault', warn };

export { loadFaultRule };
