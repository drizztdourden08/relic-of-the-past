/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import type { MenuTap } from '@app/input/menu-presses';
import type { MenuEngine, TapRelay } from '../LayoutMenuView.type';
import { heldAssignmentEvent } from './held-assignment-event';
import { eventOfTap } from './event-of-tap';

const useAssignmentTaps = ({ open, relay, notePress, noteTap, send }: {
  open: boolean; relay: TapRelay; notePress: (tap: MenuTap) => void; noteTap: () => void; send: MenuEngine['send'];
}): void => {
  useEffect(() => {
    if (!open) return;
    relay.listen((tap) => {
      notePress(tap);
      noteTap();
      send(tap.assignment ? heldAssignmentEvent(tap) : eventOfTap(tap), tap.assignment);
    });
    return () => relay.listen(null);
  }, [notePress, noteTap, open, relay, send]);
};

export { useAssignmentTaps };
