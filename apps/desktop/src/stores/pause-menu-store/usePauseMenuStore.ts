/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { reducePause } from '@rotp/game-data';
import type { PauseMenuStore } from './pause-menu-store.type';
import { CLOSED, NO_ACTIONS } from './pause-menu-store.constants';
import { pauseContext } from './pause-context';
import { cursorActionsAt } from './cursor-actions-at';
import { setMenuSinkCapturing } from '@rotp/input-mapping';
import { performEvent } from './perform-event';
import { performExit } from './perform-exit';

const usePauseMenuStore = create<PauseMenuStore>()((set, get) => ({
  state: CLOSED,
  open: false,
  refusals: 0,
  canConfirm: false,
  cursorActions: NO_ACTIONS,
  dispatch: (event) => {
    const ctx = pauseContext();
    const prev = get().state;
    const effect = performEvent(prev, event, ctx);
    if (effect === 'refused') set({ refusals: get().refusals + 1 });
    if (effect !== 'reduce') return;
    const next = reducePause(prev, event, ctx);
    if (next === prev) return;
    if (!performExit(prev, next)) return;
    setMenuSinkCapturing(next.phase === 'assigning');
    const actions = next.phase === 'browsing' ? cursorActionsAt(next, ctx) : get().cursorActions;
    set({
      state: next,
      open: next.phase !== 'closed',
      cursorActions: actions,
      canConfirm: actions.confirm !== null,
      ...(event.type === 'opened' ? { refusals: 0 } : {}),
    });
  },
}));

export { usePauseMenuStore };
