/* @layer renderer-components @kind logic */
import { partUses } from './part-uses';
import { withPartsOf } from './with-parts-of';
import type { LayoutChange } from '../layout-roots';

const removePart = (name: string): LayoutChange => (layout) => {
  if (partUses(layout, name).length > 0) return layout;
  return withPartsOf(layout, Object.fromEntries(Object.entries(layout.parts ?? {}).filter(([key]) => key !== name)));
};

export { removePart };
