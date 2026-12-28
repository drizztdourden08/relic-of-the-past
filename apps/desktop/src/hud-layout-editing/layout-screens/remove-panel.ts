/* @layer renderer-components @kind logic */
import { PANELS_PATH, withLayoutValue } from '../layout-roots';
import type { LayoutChange } from '../layout-roots';

const removePanel = (at: number): LayoutChange => (layout) => {
  const left = (layout.menu?.panels ?? []).filter((_panel, index) => index !== at);
  return withLayoutValue(layout, PANELS_PATH, left.length > 0 ? left : undefined);
};

export { removePanel };
