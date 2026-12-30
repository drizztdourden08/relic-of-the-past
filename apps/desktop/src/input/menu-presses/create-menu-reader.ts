/* @layer renderer-lib @kind logic */
import { isBindingDown, menuUse, schemeRuntime } from '@rotp/input-mapping';
import { createHoldWatch } from './hold-second';
import { menuControls } from './menu-controls';
import { NO_TILT } from './menu-presses.constants';
import { stickTilt } from './stick-tilt';
import type { ExtraVerbUse, MenuReader } from '@rotp/input-mapping';
import type { MenuControl, MenuReaderInput } from './menu-presses.type';

const isSameUse = (last: ExtraVerbUse | null, next: ExtraVerbUse): boolean =>
  last?.bindings.core === next.bindings.core && last.bindings.slots === next.bindings.slots && last.others === next.others
    && last.scheme === next.scheme;

const isMap = ({ presses }: MenuControl): boolean => presses.includes('map');

const createMenuReader = (input: MenuReaderInput): MenuReader => {
  const { onTap, onHeld, onTilt, roleButtons = false, holdsForSecond } = input;
  const watch = createHoldWatch(onTap);
  let read: ExtraVerbUse | null = null;
  let controls: MenuControl[] = [];
  let held: boolean[] = [];
  let holds = false;

  return ({ sample, lens, fresh, others }) => {
    onTilt?.(lens ? stickTilt(sample) : NO_TILT);
    if (!lens) return onHeld?.([]);
    const use: ExtraVerbUse = { bindings: lens, scheme: schemeRuntime.assignments, others };
    const moved = !isSameUse(read, use);
    if (moved) {
      read = use;
      const menu = menuUse(use, roleButtons);
      controls = menuControls(menu);
      holds = holdsForSecond?.(menu) ?? false;
      watch.drop();
    }
    const down = controls.map(({ binding }) => isBindingDown(binding, sample));
    const before = fresh || moved ? down : held;
    held = down;
    onHeld?.(controls.filter((_, i) => down[i]).flatMap(({ presses }) => presses));
    const tapped = controls.filter((_, i) => down[i] && !before[i]);
    const nowMs = performance.now();
    for (const control of tapped) {
      const { presses, slot } = control;
      if (holds && isMap(control)) watch.begin({ presses, slot }, nowMs);
      else onTap({ presses, slot });
    }
    watch.step(controls.some((control, i) => down[i] && isMap(control)), nowMs);
  };
};

export { createMenuReader };
