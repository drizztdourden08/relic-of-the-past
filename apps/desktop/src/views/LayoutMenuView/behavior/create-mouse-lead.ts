/* @layer renderer-hud @kind logic */
import type { HudTouchTarget } from '@rotp/hud';
import type { MenuPointerInput, MenuPointerSource, MouseLead } from './menu-pointer.type';
import { searchFor } from './search-for';
import { targetUnder } from './target-under';
import { touchEvents } from './touch-events';

const entryUnder = (target: HudTouchTarget | null): string | null => (
  target?.kind === 'node' && !target.moves ? target.at : null
);

const createMouseLead = ({ inputNow, setReacts }: Omit<MenuPointerSource, 'setDrag'>): MouseLead => {
  let led: string | null = null;
  let chosen: string | null = null;

  const leadTo = (at: string | null, { focus, send }: MenuPointerInput): void => {
    if (focus !== led && focus !== chosen) chosen = null;
    const next = at ?? chosen;
    if (next === null || next === focus) return;
    led = next;
    send(touchEvents.hover(next));
  };

  return {
    moveTo: (spot) => {
      const input = inputNow();
      const target = input.open ? targetUnder(spot, searchFor(input, true), input) : null;
      setReacts(target !== null && (target.kind !== 'press' || input.canPress(target.on)));
      if (input.open) leadTo(entryUnder(target), input);
    },
    choose: (at) => { chosen = at; },
    ownFocus: () => {
      const { focus } = inputNow();
      return focus === led && focus !== chosen ? null : focus;
    },
  };
};

export { createMouseLead };
