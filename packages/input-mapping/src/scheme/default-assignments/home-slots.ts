/* @layer shared-input @kind logic */
import { sameControl } from '../same-control';
import type { ButtonMapping, ModernSlot } from '@rotp/game-data';
import type { DefaultRole } from './default-assignments.type';

const homeSlots = (
  roles: readonly DefaultRole[],
  mappings: readonly ButtonMapping[],
  slots: readonly ModernSlot[],
): Map<DefaultRole, ModernSlot> => {
  const homes = new Map<DefaultRole, ModernSlot>();
  for (const role of roles) {
    const wanted = mappings.filter(({ snesButton }) => snesButton === role.button).map(({ binding }) => binding);
    const taken = [...homes.values()];
    const free = slots.filter((slot) => !taken.includes(slot));
    const home = free.find((slot) => wanted.some((binding) => sameControl(slot.binding, binding)));
    if (home) homes.set(role, home);
  }
  return homes;
};

export { homeSlots };
