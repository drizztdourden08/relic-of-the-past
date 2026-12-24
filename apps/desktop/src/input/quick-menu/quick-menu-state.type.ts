/* @layer renderer-lib @kind types */
import type { QuickMenuListener, QuickStep, RepeatingStep } from './quick-menu.type';

interface QuickMenuState {
  listener: QuickMenuListener | null;
  open: boolean;
  wasDown: boolean;
  steps: readonly QuickStep[];
  repeating: RepeatingStep | null;
  cancelDown: boolean;
}

export type { QuickMenuState };
