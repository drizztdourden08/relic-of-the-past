/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { bottleState } from './bottle-state';
import { USELESS_BOTTLES } from './bottle-state.constants';
import { BUNNY_HANDS, BUNNY_ITEMS, HANDS_FULL } from './item-refusal.constants';
import { linkStatus } from './link-status';

const itemRefusal = (core: DevCore, item: string): string | null => {
  const { bunny, carrying } = linkStatus(core);
  if (bunny && !BUNNY_ITEMS.includes(item)) return BUNNY_HANDS;
  if (carrying) return HANDS_FULL;
  if (item !== 'bottle') return null;
  const { index, content } = bottleState(core);
  return USELESS_BOTTLES.includes(content)
    ? `bottle ${index} is the selected one and holds nothing to use (${content}): select another with rotp_press`
    : null;
};

export { itemRefusal };
