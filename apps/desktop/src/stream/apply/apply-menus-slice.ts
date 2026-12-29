/* @layer renderer-app @kind logic */
import type { FunctionMapping } from '@rotp/features';
import type { MenusSlice } from '@rotp/stream-views';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useLayoutMenuStore } from '@app/stores/layout-menu-store';
import { applyStores } from '@app/stream-stores';
import { applyWhenNew } from './apply-when-new';

const applyMenusSlice = ({ stores, core, menu, quick, menuFailed, functions }: MenusSlice): void => {
  const { take } = useFedCoreStore.getState();
  applyWhenNew('core', core, () => take(core));
  applyWhenNew('menu', menu, () => take({ menu }));
  applyWhenNew('quick-state', quick, () => take({ quick }));
  applyWhenNew('functions', functions, () => take({ functions: functions as FunctionMapping[] }));
  useLayoutMenuStore.setState({ failed: menuFailed ? useHudLayoutStore.getState().layout : null });
  applyStores('menus', stores);
};

export { applyMenusSlice };
