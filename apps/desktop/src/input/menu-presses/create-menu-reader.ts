/* @layer renderer-lib @kind logic */
import { isBindingDown, schemeRuntime, withRoleButtons } from '@rotp/input-mapping';
import { menuControls } from './menu-controls';
import type { InputBinding, ModernBindings, ModernScheme } from '@rotp/game-data';
import type { MenuReader } from '@rotp/input-mapping';
import type { MenuControl, MenuTapListener } from './menu-presses.type';

const createMenuReader = (onTap: MenuTapListener, roleButtons = false): MenuReader => {
  let read: ModernBindings | null = null;
  let othersRead: readonly InputBinding[] | null = null;
  let schemeRead: ModernScheme | null = null;
  let controls: MenuControl[] = [];
  let held: boolean[] = [];

  return ({ sample, lens, fresh, others }) => {
    if (!lens) return;
    const scheme = schemeRuntime.assignments;
    const moved = read?.core !== lens.core || read.slots !== lens.slots || othersRead !== others
      || (roleButtons && schemeRead !== scheme);
    if (moved) {
      read = lens;
      othersRead = others;
      schemeRead = scheme;
      const use = { bindings: lens, scheme, others };
      controls = menuControls(roleButtons ? withRoleButtons(use) : use);
    }
    const down = controls.map(({ binding }) => isBindingDown(binding, sample));
    const before = fresh || moved ? down : held;
    held = down;
    const tapped = controls.filter((_, i) => down[i] && !before[i]);
    for (const { presses, slot } of tapped) onTap({ presses, slot });
  };
};

export { createMenuReader };
