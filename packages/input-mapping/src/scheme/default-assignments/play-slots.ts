/* @layer shared-input @kind logic */
import { sameControl } from '../same-control';
import type { ModernBindings, ModernSlot } from '@rotp/game-data';

const playSlots = ({ core, slots }: ModernBindings): ModernSlot[] => {
  const tabs = [core.prevScreen, core.nextScreen];
  return slots.filter(({ binding }) => binding.type !== 'none' && !tabs.some((tab) => sameControl(tab, binding)));
};

export { playSlots };
