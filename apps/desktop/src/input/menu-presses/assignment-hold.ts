/* @layer renderer-lib @kind logic */
import { ASSIGNMENT_HOLD_MS } from './menu-presses.constants';
import type { MenuControl, MenuReaderInput } from './menu-presses.type';

const assignmentHold = ({ assignmentOf, onAssigning, onShort, onTap }: MenuReaderInput) => {
  let pending: { control: MenuControl; target: string; since: number } | null = null;
  const clear = (): void => {
    if (pending) onAssigning?.(0);
    pending = null;
  };
  return {
    clear,
    start: (control: MenuControl, now: number): boolean => {
      const target = assignmentOf?.(control);
      if (!target) return false;
      pending = { control, target, since: now };
      onAssigning?.(control.slot ?? 0);
      return true;
    },
    step: (down: readonly MenuControl[], now: number): void => {
      if (!pending) return;
      const { control, target, since } = pending;
      if (assignmentOf?.(control) !== target) return clear();
      if (!down.includes(control)) {
        clear();
        onShort?.(control);
        return;
      }
      if (now - since < ASSIGNMENT_HOLD_MS) return;
      clear();
      onTap({ ...control, assignment: target });
    },
  };
};

export { assignmentHold };
