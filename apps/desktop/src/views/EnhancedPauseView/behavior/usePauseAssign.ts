/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { GEAR_HINTS, REFUSE_MS } from '../EnhancedPauseView.constants';
import type { PauseScreenWords } from '../../PauseMenuView';
import type { PauseScreen, PauseSection, SlotIndex } from '@rotp/game-data';
import type { PauseAssign } from '../EnhancedPauseView.type';
import { wrapHint } from './wrap-hint';

type Hints = PauseScreenWords['hints'];

const standingHint = (screen: PauseScreen, section: PauseSection, hints: Hints): string => {
  if (screen === 'items') return hints.assign;
  if (screen === 'gear') return hints[GEAR_HINTS[section] ?? 'gear'];
  return '';
};

const usePauseAssign = (screen: PauseScreen, section: PauseSection, hints: Hints): PauseAssign => {
  const refusals = usePauseMenuStore((s) => s.refusals);
  const [flashing, setFlashing] = useState(false);

  useEffect(() => {
    if (refusals === 0) return;
    setFlashing(true);
    const timer = setTimeout(() => setFlashing(false), REFUSE_MS);
    return () => clearTimeout(timer);
  }, [refusals]);

  const assign = useCallback((slot: SlotIndex) => {
    usePauseMenuStore.getState().dispatch({ type: 'slot', slot });
  }, []);

  const hintLines = useMemo(
    () => wrapHint(flashing ? hints.refuse : standingHint(screen, section, hints)),
    [flashing, hints, screen, section],
  );

  return { assign, hintLines };
};

export { usePauseAssign };
