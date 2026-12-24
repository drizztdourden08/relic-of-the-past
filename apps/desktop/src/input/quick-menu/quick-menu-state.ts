/* @layer renderer-lib @kind logic */
import type { QuickMenuState } from './quick-menu-state.type';

const quickMenuState: QuickMenuState = {
  listener: null, open: false, wasDown: true, steps: [], repeating: null, cancelDown: false,
};

export { quickMenuState };
