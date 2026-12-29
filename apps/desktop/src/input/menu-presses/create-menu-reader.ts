/* @layer renderer-lib @kind logic */
import { isBindingDown, schemeRuntime, withRoleButtons } from '@rotp/input-mapping';
import { menuControls } from './menu-controls';
import { stickTilt } from './stick-tilt';
import type { ExtraVerbUse, MenuReader } from '@rotp/input-mapping';
import type { MenuControl, MenuTapListener } from './menu-presses.type';

const isSameUse = (last: ExtraVerbUse | null, next: ExtraVerbUse, roleButtons: boolean): boolean =>
  last?.bindings.core === next.bindings.core && last.bindings.slots === next.bindings.slots && last.others === next.others
    && (!roleButtons || last.scheme === next.scheme);

const createMenuReader = (onTap: MenuTapListener, roleButtons = false, onTilt?: (tilt: number) => void): MenuReader => {
  let read: ExtraVerbUse | null = null;
  let controls: MenuControl[] = [];
  let held: boolean[] = [];

  return ({ sample, lens, fresh, others }) => {
    if (!lens) return;
    const use: ExtraVerbUse = { bindings: lens, scheme: schemeRuntime.assignments, others };
    const moved = !isSameUse(read, use, roleButtons);
    if (moved) {
      read = use;
      controls = menuControls(roleButtons ? withRoleButtons(use) : use);
    }
    const down = controls.map(({ binding }) => isBindingDown(binding, sample));
    const before = fresh || moved ? down : held;
    held = down;
    const tapped = controls.filter((_, i) => down[i] && !before[i]);
    for (const { presses, slot } of tapped) onTap({ presses, slot });
    const tilt = onTilt ? stickTilt(sample) : 0;
    if (tilt !== 0) onTilt?.(tilt);
  };
};

export { createMenuReader };
