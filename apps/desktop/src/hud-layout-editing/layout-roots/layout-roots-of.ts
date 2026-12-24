/* @layer renderer-components @kind logic */
import { isHudNode } from '../node-edits';
import { PAGE_LABEL, ROOT_SLOTS } from './layout-roots.constants';
import { pagePathsOf } from './page-paths-of';
import { partRootsOf } from './part-roots-of';
import { valueAt } from './value-at';
import type { HudLayout } from '@rotp/hud';
import type { LayoutRoot, RootSlot } from './layout-roots.type';

const rootAt = (layout: HudLayout, slot: RootSlot): LayoutRoot[] => {
  const node = valueAt(layout, slot.path);
  return isHudNode(node) && node.kind === 'container' ? [{ ...slot, key: slot.path.join('.'), node }] : [];
};

const layoutRootsOf = (layout: HudLayout): readonly LayoutRoot[] => [
  ...ROOT_SLOTS.flatMap((slot) => rootAt(layout, slot)),
  ...pagePathsOf(layout).flatMap((path) => rootAt(layout, { path: [...path, 'root'], label: PAGE_LABEL })),
  ...partRootsOf(layout),
];

export { layoutRootsOf };
