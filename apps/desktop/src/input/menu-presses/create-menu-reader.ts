/* @layer renderer-lib @kind logic */
import { isBindingDown, schemeRuntime } from '@rotp/input-mapping';
import { menuControls } from './menu-controls';
import type { InputBinding, ModernBindings } from '@rotp/game-data';
import type { MenuReader } from '@rotp/input-mapping';
import type { MenuControl, MenuTapListener } from './menu-presses.type';

const createMenuReader = (onTap: MenuTapListener): MenuReader => {
  let read: ModernBindings | null = null;
  let othersRead: readonly InputBinding[] | null = null;
  let controls: MenuControl[] = [];
  let held: boolean[] = [];

  return ({ sample, lens, fresh, others }) => {
    if (!lens) return;
    const moved = read?.core !== lens.core || read.slots !== lens.slots || othersRead !== others;
    if (moved) {
      read = lens;
      othersRead = others;
      controls = menuControls({ bindings: lens, scheme: schemeRuntime.assignments, others });
    }
    const down = controls.map(({ binding }) => isBindingDown(binding, sample));
    const before = fresh || moved ? down : held;
    held = down;
    const tapped = controls.filter((_, i) => down[i] && !before[i]);
    for (const { presses, slot } of tapped) onTap({ presses, slot });
  };
};

export { createMenuReader };
