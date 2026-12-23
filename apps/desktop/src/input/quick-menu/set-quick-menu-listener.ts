/* @layer renderer-lib @kind logic */
import { holdUntilRelease } from '@rotp/input-mapping';
import { quickMenuState } from './quick-menu-state';
import type { QuickMenuListener } from './quick-menu.type';

const setQuickMenuListener = (listener: QuickMenuListener | null): void => {
  if (quickMenuState.open && !listener) holdUntilRelease();
  quickMenuState.listener = listener;
  quickMenuState.wasDown = true;
  if (!listener) quickMenuState.open = false;
};

export { setQuickMenuListener };
