/* @layer renderer-components @kind logic */
import { isHudNode } from '../node-edits';
import { PAGE_LABEL, ROOT_SLOTS } from './layout-roots.constants';
import { pagePathsOf } from './page-paths-of';
import { valueAt } from './value-at';
import type { HudLayout } from '@rotp/hud';
import type { LayoutRoot, RootSlot } from './layout-roots.type';

const rootAt = (layout: HudLayout, slot: RootSlot, name: string): LayoutRoot[] => {
  const node = valueAt(layout, slot.path);
  return isHudNode(node) && node.kind === 'container' ? [{ ...slot, key: slot.path.join('.'), name, node }] : [];
};

const pageName = (page: unknown): string => {
  const title = valueAt(page, ['title']);
  return typeof title === 'string' ? title : String(valueAt(page, ['id']) ?? '');
};

const layoutRootsOf = (layout: HudLayout): readonly LayoutRoot[] => [
  ...ROOT_SLOTS.flatMap((slot) => rootAt(layout, slot, '')),
  ...pagePathsOf(layout).flatMap((path) =>
    rootAt(layout, { path: [...path, 'root'], label: PAGE_LABEL }, pageName(valueAt(layout, path)))),
];

export { layoutRootsOf };
