/* @layer shared-input @kind logic */
import { slotHolding } from '@rotp/game-data';
import { sameControl } from '../same-control';
import { MENU_MOVES } from './role-buttons.constants';
import type { InputBinding, SlotAssignment } from '@rotp/game-data';
import type { ExtraVerbUse } from '../extra-verbs/extra-verbs.type';

const roleBinding = ({ bindings, scheme }: ExtraVerbUse, role: SlotAssignment): InputBinding | null => {
  const { core, slots } = bindings;
  const index = slotHolding(slots, scheme.assignments, role);
  const binding = slots.find((slot) => slot.index === index)?.binding;
  if (!binding || binding.type === 'none') return null;
  return MENU_MOVES.some((verb) => sameControl(core[verb], binding)) ? null : binding;
};

export { roleBinding };
