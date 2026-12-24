/* @layer renderer-hud @kind hook */
import { useRef } from 'react';
import type { PauseState } from '@rotp/game-data';
import { FIRST_CELL } from '../EnhancedPauseView.constants';
import type { BrowsingView } from '../EnhancedPauseView.type';

const useVisibleBrowsing = (state: PauseState, canConfirm: boolean): BrowsingView => {
  const seen = useRef<BrowsingView>(FIRST_CELL);

  if (state.phase === 'browsing' || state.phase === 'assigning') {
    const { screen, section, cursor } = state;
    seen.current = { screen, section, cursor, canConfirm, assigning: state.phase === 'assigning' };
  }

  return seen.current;
};

export { useVisibleBrowsing };
