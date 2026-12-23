/* @layer renderer-stores @kind logic */
import type { PauseState } from '@rotp/game-data';
import { performExit } from './perform-exit';
import { usePauseMenuStore } from './usePauseMenuStore';

const leavePauseMenu = (via: 'continue' | 'save-quit'): boolean => {
  const { state } = usePauseMenuStore.getState();
  const closing: PauseState = { phase: 'closing', via };
  if (state.phase === 'closing' || !performExit(state, closing)) return false;
  usePauseMenuStore.setState({ state: closing });
  return true;
};

export { leavePauseMenu };
