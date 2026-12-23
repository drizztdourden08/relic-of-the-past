/* @layer renderer-stores @kind logic */
import type { PauseContext, PauseEvent, PauseState, SlotIndex } from '@rotp/game-data';
import { settleAssigning } from '@rotp/game-data';
import type { PauseEffect } from './pause-menu-store.type';
import { assignFromCursor } from './assign-from-cursor';
import { performConfirm } from './perform-confirm';

const performSlot = (prev: PauseState, slot: SlotIndex, ctx: PauseContext): PauseEffect => {
  if (prev.phase === 'assigning') {
    assignFromCursor(settleAssigning(prev), slot, ctx);
    return 'reduce';
  }
  return assignFromCursor(prev, slot, ctx) ? 'refused' : 'done';
};

const performEvent = (prev: PauseState, event: PauseEvent, ctx: PauseContext): PauseEffect => {
  if (event.type === 'slot') return performSlot(prev, event.slot, ctx);
  if (event.type === 'confirm' && !performConfirm(prev, ctx)) return 'refused';
  return 'reduce';
};

export { performEvent };
