/* @layer renderer-hud @kind logic */
import { reduceMenu } from '@rotp/hud';
import type { HudMenuEvent } from '@rotp/hud';
import { slotTargetOf } from '@app/hud/menu-data';
import type { MenuTap } from '@app/input/menu-presses';
import type { MenuEventOf } from '../LayoutMenuView.type';
import { eventOfTap } from './event-of-tap';

const heldAssignmentEvent = (tap: MenuTap): MenuEventOf => (state, view) => {
  if (tap.slot) {
    const onSlot: HudMenuEvent = { kind: 'press', on: 'slot-any', slot: tap.slot };
    const effect = reduceMenu(state, onSlot, view).effect;
    if (effect?.do === 'assign' || effect?.do === 'unassign') return onSlot;
    const direct: HudMenuEvent = { kind: 'act', press: { on: 'slot-any', act: { do: 'assign', slot: tap.slot } } };
    const chosen = reduceMenu(state, direct, view).effect;
    if (chosen?.do === 'assign' && slotTargetOf(chosen.list, chosen.entry)) return direct;
  }
  return eventOfTap(tap)(state, view);
};

export { heldAssignmentEvent };
