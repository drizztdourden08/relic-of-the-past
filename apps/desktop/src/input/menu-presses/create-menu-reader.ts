/* @layer renderer-lib @kind logic */
import { isBindingDown, menuUse, schemeRuntime } from '@rotp/input-mapping';
import { assignmentHold } from './assignment-hold';
import { createHoldWatch } from './hold-second';
import { isMap } from './is-map';
import { menuControls } from './menu-controls';
import { movingTap } from './moving-tap';
import { NO_TILT } from './menu-presses.constants';
import { stickTilt } from './stick-tilt';
import type { ExtraVerbUse, MenuReader } from '@rotp/input-mapping';
import type { MenuControl, MenuReaderInput } from './menu-presses.type';

const isSameUse = (last: ExtraVerbUse | null, next: ExtraVerbUse): boolean =>
  last?.bindings.core === next.bindings.core && last.bindings.slots === next.bindings.slots && last.others === next.others
    && last.scheme === next.scheme;

const createMenuReader = (input: MenuReaderInput): MenuReader => {
  const { onTap, onHeld, onTilt, roleButtons = false, holdsForSecond } = input;
  const watch = createHoldWatch(onTap), assignment = assignmentHold(input);
  let read: ExtraVerbUse | null = null;
  let controls: MenuControl[] = [];
  let held: boolean[] = [];
  let holds = false;

  const take = (use: ExtraVerbUse): void => {
    read = use;
    const menu = menuUse(use, roleButtons);
    controls = menuControls(menu, input.navigatePad ?? roleButtons);
    holds = holdsForSecond?.(menu) ?? false;
    watch.drop();
    assignment.clear();
  };

  const reset = (): void => { assignment.clear(); onHeld?.([]); };
  const report = (pressed: MenuControl[]): void => onHeld?.(pressed.flatMap(({ presses }) => presses));
  return ({ sample, lens, fresh, others }) => {
    onTilt?.(lens ? stickTilt(sample) : NO_TILT);
    if (!lens) return reset();
    const use: ExtraVerbUse = { bindings: lens, scheme: schemeRuntime.assignments, others };
    const moved = !isSameUse(read, use);
    if (moved) take(use);
    const down = controls.map(({ binding }) => isBindingDown(binding, sample));
    if (fresh) assignment.clear();
    const before = fresh || moved ? down : held;
    held = down;
    const pressed = controls.filter((_, i) => down[i]);
    report(pressed);
    const tapped = controls.filter((_, i) => down[i] && !before[i]);
    const nowMs = performance.now();
    for (const control of tapped) {
      if (!assignment.start(control, nowMs)) watch.tap(movingTap(control), nowMs, holds);
    }
    assignment.step(pressed, nowMs);
    watch.step(pressed.some(isMap), nowMs);
  };
};

export { createMenuReader };
