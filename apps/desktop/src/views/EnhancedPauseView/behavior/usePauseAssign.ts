/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePauseMenuStore } from '@app/stores/pause-menu-store';
import { GEAR_HINTS, REFUSE_MS } from '../EnhancedPauseView.constants';
import type { SlotIndex } from '@rotp/game-data';
import type { BrowsingView, HintWords, PauseAssign } from '../EnhancedPauseView.type';
import { wrapHint } from './wrap-hint';

const standingHint = ({ screen, section, assigning }: BrowsingView, hints: HintWords): string => {
  if (assigning) return hints.choose;
  if (screen === 'items') return hints.assign;
  if (screen === 'gear') return hints[GEAR_HINTS[section] ?? 'gear'];
  return '';
};

const usePauseAssign = (visible: BrowsingView, hints: HintWords): PauseAssign => {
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
    () => wrapHint(flashing ? hints.refuse : standingHint(visible, hints)),
    [flashing, hints, visible],
  );

  return { assign, hintLines };
};

export { usePauseAssign };
