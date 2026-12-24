/* @layer renderer-components @kind logic */
import { SCREEN_KEY } from './layout-roots.constants';
import { focusRoot } from './focus-root';
import { layoutRootsOf } from './layout-roots-of';
import { partTreeOf } from './part-tree-of';
import { withLayoutValue } from './with-layout-value';
import type { HudLayout } from '@rotp/hud';
import type { LayoutChange } from './layout-roots.type';

const editRoot = (layout: HudLayout, key: string, change: LayoutChange): HudLayout => {
  const root = layoutRootsOf(layout).find((entry) => entry.key === key);
  if (!root || root.key === SCREEN_KEY) return change(layout);
  const focused = focusRoot(layout, key);
  const next = change(focused);
  if (next.screen === focused.screen) return layout;
  return withLayoutValue(layout, root.path, root.part ? partTreeOf(next.screen) : next.screen);
};

export { editRoot };
