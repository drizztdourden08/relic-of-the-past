/* @layer renderer-lib @kind logic */
import type { QuickMenuListener, QuickStep } from './quick-menu.type';

interface QuickMenuState {
  listener: QuickMenuListener | null;
  open: boolean;
  wasDown: boolean;
  steps: readonly QuickStep[];
}

const quickMenuState: QuickMenuState = { listener: null, open: false, wasDown: true, steps: [] };

export { quickMenuState };
