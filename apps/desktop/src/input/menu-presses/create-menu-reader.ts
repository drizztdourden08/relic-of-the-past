/* @layer renderer-lib @kind logic */
import { isBindingDown, menuUse, schemeRuntime } from '@rotp/input-mapping';
import { menuControls } from './menu-controls';
import { NO_TILT } from './menu-presses.constants';
import { stickTilt } from './stick-tilt';
import type { ExtraVerbUse, MenuReader } from '@rotp/input-mapping';
import type { MenuControl, MenuReaderInput } from './menu-presses.type';

const isSameUse = (last: ExtraVerbUse | null, next: ExtraVerbUse): boolean =>
  last?.bindings.core === next.bindings.core && last.bindings.slots === next.bindings.slots && last.others === next.others
    && last.scheme === next.scheme;

const createMenuReader = ({ onTap, onHeld, onTilt, roleButtons = false }: MenuReaderInput): MenuReader => {
  let read: ExtraVerbUse | null = null;
  let controls: MenuControl[] = [];
  let held: boolean[] = [];

  return ({ sample, lens, fresh, others }) => {
    onTilt?.(lens ? stickTilt(sample) : NO_TILT);
    if (!lens) return onHeld?.([]);
    const use: ExtraVerbUse = { bindings: lens, scheme: schemeRuntime.assignments, others };
    const moved = !isSameUse(read, use);
    if (moved) {
      read = use;
      controls = menuControls(menuUse(use, roleButtons));
    }
    const down = controls.map(({ binding }) => isBindingDown(binding, sample));
    const before = fresh || moved ? down : held;
    held = down;
    onHeld?.(controls.filter((_, i) => down[i]).flatMap(({ presses }) => presses));
    const tapped = controls.filter((_, i) => down[i] && !before[i]);
    for (const { presses, slot } of tapped) onTap({ presses, slot });
  };
};

export { createMenuReader };
