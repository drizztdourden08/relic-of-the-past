/* @layer renderer-components @kind logic */
import { layoutRootsOf } from './layout-roots-of';
import type { HudLayout } from '@rotp/hud';

const focusRoot = (layout: HudLayout, key: string): HudLayout => {
  const root = layoutRootsOf(layout).find((entry) => entry.key === key);
  return root && root.node !== layout.screen ? { ...layout, screen: root.node } : layout;
};

export { focusRoot };
