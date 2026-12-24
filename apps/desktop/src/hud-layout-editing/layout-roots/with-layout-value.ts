/* @layer renderer-components @kind logic */
import { valueAt } from './value-at';
import { withValueAt } from './with-value-at';
import type { HudLayout } from '@rotp/hud';
import type { RootPath } from './layout-roots.type';

const withLayoutValue = (layout: HudLayout, path: RootPath, value: unknown): HudLayout => {
  const [top, ...rest] = path;
  if (top === undefined) return layout;
  return { ...layout, [top]: withValueAt(valueAt(layout, [top]), rest, value) };
};

export { withLayoutValue };
