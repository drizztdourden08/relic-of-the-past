/* @layer renderer-components @kind logic */
import { mapUses } from './map-uses';
import { partOf } from './part-of';
import { renamedKey } from './renamed-key';
import { withPartsOf } from './with-parts-of';
import type { LayoutChange } from '../layout-roots';

const renamePart = (from: string, to: string): LayoutChange => (layout) => {
  if (from === to || !partOf(layout.parts, from) || partOf(layout.parts, to)) return layout;
  const moved = withPartsOf(layout, renamedKey(layout.parts ?? {}, from, to));
  return mapUses(moved, from, (use) => ({ ...use, name: to }));
};

export { renamePart };
