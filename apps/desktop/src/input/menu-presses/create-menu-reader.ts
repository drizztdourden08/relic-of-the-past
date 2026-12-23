/* @layer renderer-lib @kind logic */
import { isBindingDown } from '@rotp/input-mapping';
import { menuControls } from './menu-controls';
import type { ModernBindings } from '@rotp/game-data';
import type { MenuReader } from '@rotp/input-mapping';
import type { MenuControl, MenuTapListener } from './menu-presses.type';

const createMenuReader = (onTap: MenuTapListener): MenuReader => {
  let lensRead: ModernBindings['core'] | null = null;
  let controls: MenuControl[] = [];
  let held: boolean[] = [];

  return ({ sample, lens, fresh }) => {
    if (!lens) return;
    const moved = lensRead !== lens.core;
    if (moved) {
      lensRead = lens.core;
      controls = menuControls(lens);
    }
    const down = controls.map(({ binding }) => isBindingDown(binding, sample));
    const before = fresh || moved ? down : held;
    held = down;
    const tapped = controls.filter((_, i) => down[i] && !before[i]);
    for (const { presses, slot } of tapped) onTap({ presses, slot });
  };
};

export { createMenuReader };
