/* @layer renderer-lib @kind logic */
import type { QuickMenuListener, QuickStep, RepeatingStep } from './quick-menu.type';

interface QuickMenuState {
  listener: QuickMenuListener | null;
  open: boolean;
  wasDown: boolean;
  steps: readonly QuickStep[];
  repeating: RepeatingStep | null;
  cancelDown: boolean;
}

const quickMenuState: QuickMenuState = {
  listener: null, open: false, wasDown: true, steps: [], repeating: null, cancelDown: false,
};

export { quickMenuState };
