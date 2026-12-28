/* @layer renderer-widgets @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useText } from '@drizztdourden08/brock-react';
import { cheatSetPalaceGateOpen, palaceGateState } from '@app/game';
import { GATES_RECHECK_MS } from '../../../CheatsWidget.constants';
import { useInPlay } from '../../../behavior/useInPlay';
import { palaceGateReason } from './palace-gate-reason';
import type { PalaceGate } from '../RulesTab.type';

const usePalaceGate = (): PalaceGate => {
  const text = useText();
  const inPlay = useInPlay();
  const [state, setState] = useState(palaceGateState);

  useEffect(() => {
    const refresh = () => setState(palaceGateState());
    refresh();
    const timer = setInterval(refresh, GATES_RECHECK_MS);
    return () => clearInterval(timer);
  }, [inPlay]);

  const set = useCallback((open: boolean) => {
    cheatSetPalaceGateOpen(open);
    setState(palaceGateState());
  }, []);

  const reason = palaceGateReason(state, inPlay);
  return { open: state === 'open', reason: reason === undefined ? undefined : text(reason), set };
};

export { usePalaceGate };
