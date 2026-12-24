/* @layer shared-input @kind logic */
import { CAPTURE_CONSUMED_VERBS, MENU_CONSUMED_VERBS } from './menu-shadowed-slots.constants';
import { sameControl } from './same-control';
import type { ModernBindings, SlotIndex } from '@rotp/game-data';

const menuShadowedSlots = (bindings: ModernBindings, capturing = false): Set<SlotIndex> => {
  const consumed = capturing ? CAPTURE_CONSUMED_VERBS : MENU_CONSUMED_VERBS;
  const verbs = consumed.map(verb => bindings.core[verb]);
  const shadowed = new Set<SlotIndex>();
  for (const slot of bindings.slots) {
    if (verbs.some(verb => sameControl(verb, slot.binding))) shadowed.add(slot.index);
  }
  return shadowed;
};

export { menuShadowedSlots };
