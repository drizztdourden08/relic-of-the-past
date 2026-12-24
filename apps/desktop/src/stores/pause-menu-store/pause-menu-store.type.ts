/* @layer renderer-stores @kind types */
import type { ConfirmVerb, PauseEvent, PauseState } from '@rotp/game-data';

interface PauseCursorActions {
  confirm: ConfirmVerb | null;
  assign: boolean;
  pick: boolean;
  back: boolean;
}

type PauseEffect = 'refused' | 'done' | 'reduce';

interface PauseMenuStore {
  state: PauseState;
  dispatch: (event: PauseEvent) => void;
  open: boolean;
  refusals: number;
  canConfirm: boolean;
  cursorActions: PauseCursorActions;
}

export type { PauseCursorActions, PauseEffect, PauseMenuStore };
