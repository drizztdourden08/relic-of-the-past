/* @layer shared-hud @kind logic */
import type { HudMenuData } from '../menu-data.type';

const slotName = ({ lists }: HudMenuData, slot: number): string => {
  if (slot <= 0) return '';
  const held = lists.slots?.find((entry, index) => (entry.numbers.slot ?? index + 1) === slot);
  return held?.texts.button ?? '';
};

export { slotName };
