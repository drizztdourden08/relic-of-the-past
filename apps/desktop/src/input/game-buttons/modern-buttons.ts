/* @layer renderer-lib @kind logic */
import { sameAssignment } from '@rotp/game-data';
import type { InputBinding, ModernBindings, SlotAssignment, SlotIndex } from '@rotp/game-data';
import { ROLE_OF_BUTTON, VERB_OF_BUTTON } from './game-buttons.constants';
import type { GameButton } from './game-buttons.type';

const heldBy = ({ slots }: ModernBindings, assignments: Record<SlotIndex, SlotAssignment>, kind: SlotAssignment['kind']): InputBinding => {
  const slot = slots.find(({ index, binding }) =>
    binding.type !== 'none' && sameAssignment(assignments[index], { kind } as SlotAssignment));
  return slot?.binding ?? { type: 'none' };
};

const modernButtons = (bindings: ModernBindings, assignments: Record<SlotIndex, SlotAssignment>): GameButton[] => [
  ...ROLE_OF_BUTTON.map(([snesButton, kind]): GameButton => ({ snesButton, binding: heldBy(bindings, assignments, kind) })),
  ...VERB_OF_BUTTON.map(([snesButton, verb]): GameButton => ({ snesButton, binding: bindings.core[verb] })),
];

export { modernButtons };
