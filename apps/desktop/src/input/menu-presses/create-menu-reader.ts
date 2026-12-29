/* @layer renderer-lib @kind logic */
import { isBindingDown, schemeRuntime, withRoleButtons } from '@rotp/input-mapping';
import { menuControls } from './menu-controls';
import { stickTilt } from './stick-tilt';
import type { ExtraVerbUse, MenuReader } from '@rotp/input-mapping';
import type { MenuControl, MenuReaderInput } from './menu-presses.type';

const isSameUse = (last: ExtraVerbUse | null, next: ExtraVerbUse, roleButtons: boolean): boolean =>
  last?.bindings.core === next.bindings.core && last.bindings.slots === next.bindings.slots && last.others === next.others
    && (!roleButtons || last.scheme === next.scheme);

const createMenuReader = ({ onTap, onHeld, onTilt, roleButtons = false }: MenuReaderInput): MenuReader => {
  let read: ExtraVerbUse | null = null;
  let controls: MenuControl[] = [];
  let held: boolean[] = [];

  const readAgain = (use: ExtraVerbUse): boolean => {
    if (isSameUse(read, use, roleButtons)) return false;
    read = use;
    controls = menuControls(roleButtons ? withRoleButtons(use) : use);
    return true;
  };

  return ({ sample, lens, fresh, others }) => {
    if (!lens) return onHeld([]);
    const moved = readAgain({ bindings: lens, scheme: schemeRuntime.assignments, others });
    const down = controls.map(({ binding }) => isBindingDown(binding, sample));
    const before = fresh || moved ? down : held;
    held = down;
    onHeld(controls.filter((_, i) => down[i]).flatMap(({ presses }) => presses));
    const tapped = controls.filter((_, i) => down[i] && !before[i]);
    for (const { presses, slot } of tapped) onTap({ presses, slot });
    const tilt = stickTilt(sample);
    if (tilt !== 0) onTilt(tilt);
  };
};

export { createMenuReader };
