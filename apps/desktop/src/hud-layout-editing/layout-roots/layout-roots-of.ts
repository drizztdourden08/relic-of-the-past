/* @layer renderer-components @kind logic */
import { isHudNode } from '../node-edits';
import { PAGE_FRAME_ID, PAGE_LABEL, PANEL_LABEL, ROOT_SLOTS } from './layout-roots.constants';
import { pagePathsOf } from './page-paths-of';
import { panelPathsOf } from './panel-paths-of';
import { partFrame } from './part-frame';
import { partRootsOf } from './part-roots-of';
import { valueAt } from './value-at';
import type { HudLayout } from '@rotp/hud';
import type { LayoutRoot, RootSlot } from './layout-roots.type';

const rootAt = (layout: HudLayout, slot: RootSlot): LayoutRoot[] => {
  const node = valueAt(layout, slot.path);
  if (!isHudNode(node)) return [];
  const root = node.kind === 'container' ? node : partFrame(node, PAGE_FRAME_ID);
  return [{ ...slot, key: slot.path.join('.'), node: root }];
};

const layoutRootsOf = (layout: HudLayout): readonly LayoutRoot[] => [
  ...ROOT_SLOTS.flatMap((slot) => rootAt(layout, slot)),
  ...pagePathsOf(layout).flatMap((path) => rootAt(layout, { path: [...path, 'root'], label: PAGE_LABEL })),
  ...panelPathsOf(layout).flatMap((path) => rootAt(layout, { path: [...path, 'root'], label: PANEL_LABEL })),
  ...partRootsOf(layout),
];

export { layoutRootsOf };
