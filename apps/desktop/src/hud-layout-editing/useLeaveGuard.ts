/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import { leaveGuards, quitGuards, useNavigation, useT } from '@drizztdourden08/brock-react';
import { askUnsaved } from './ask-unsaved';
import type { LeaveGuardInput } from './layout-actions.type';

const useLeaveGuard = (input: LeaveGuardInput): (() => void) => {
  const t = useT();
  const { dirty, save } = input;
  const { close } = useNavigation();
  const state = useRef({ released: false, asking: false, save });
  state.current.save = save;

  const ask = useCallback(async () => {
    const held = state.current;
    if (held.asking || held.released) return;
    held.asking = true;
    const leaving = await askUnsaved(t, () => held.save());
    held.asking = false;
    if (!leaving) return;
    held.released = true;
    close();
  }, [close, t]);

  useEffect(() => {
    if (!dirty) return undefined;
    state.current.released = false;
    const quitMessage = t('hud-editor:unsaved.quit');
    const offLeave = leaveGuards.add(() => {
      if (state.current.released) return false;
      queueMicrotask(() => { void ask(); });
      return true;
    });
    const offQuit = quitGuards.add(() => (state.current.released ? undefined : quitMessage));
    return () => {
      offLeave();
      offQuit();
    };
  }, [ask, dirty, t]);

  return close;
};

export { useLeaveGuard };
