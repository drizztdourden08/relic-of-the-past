/* @layer renderer-hud @kind hook */
import { useLayoutEffect } from 'react';
import type { MenuEngine, TapRelay } from '../LayoutMenuView.type';
import { heldAssignmentEvent } from './held-assignment-event';

const useAssignmentRelay = (open: boolean, relay: TapRelay, assignment: MenuEngine['assignment'], show: (slot: number) => void): void => {
  useLayoutEffect(() => {
    if (!open) return;
    relay.setAssignment((tap) => assignment(heldAssignmentEvent(tap)), show);
    return () => relay.setAssignment(null);
  }, [assignment, open, relay, show]);
};

export { useAssignmentRelay };
