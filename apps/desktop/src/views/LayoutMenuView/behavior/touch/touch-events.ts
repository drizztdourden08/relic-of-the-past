/* @layer renderer-hud @kind logic */
import { menuScope, resolvePress } from '@rotp/hud';
import type { HudAction, HudMenuState } from '@rotp/hud';
import type { MenuEventOf } from '../../LayoutMenuView.type';
import { PICKS_UP } from './menu-touch.constants';

const touchEvents = {
  point: (at: string): MenuEventOf => () => ({ kind: 'point', at }),

  leavePanel: (at: string): MenuEventOf => (state, view) => (
    view.elsewhere?.some(({ id }) => id === at) && resolvePress('cancel', state, view)?.press.act.do === 'close-panel'
      ? { kind: 'press', on: 'cancel' }
      : null
  ),

  confirmIf: (isWanted: (act: HudAction['do'], state: HudMenuState) => boolean): MenuEventOf => (state, view) => {
    const act = resolvePress('confirm', state, view)?.press.act.do;
    return act && isWanted(act, state) ? { kind: 'press', on: 'confirm' } : null;
  },

  pickUp: ((state, view) => {
    if (resolvePress('slot-any', state, view)) return null;
    const act = resolvePress('confirm', state, view)?.press.act.do;
    return act && PICKS_UP.has(act) ? { kind: 'press', on: 'confirm' } : null;
  }) satisfies MenuEventOf,

  onSlot: (slot: number): MenuEventOf => (state, view) => (
    !state.picked && menuScope(state, view).numbers.focus_slot === slot ? null : { kind: 'press', on: 'slot-any', slot }
  ),

  letGo: ((state) => (state.picked ? { kind: 'press', on: 'pause' } : null)) satisfies MenuEventOf,
};

export { touchEvents };
