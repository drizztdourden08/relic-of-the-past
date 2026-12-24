/* @layer renderer-components @kind logic */
import { partOf } from './part-of';
import { withPartsOf } from './with-parts-of';
import type { LayoutChange } from '../layout-roots';

const duplicatePart = (from: string, name: string): LayoutChange => (layout) => {
  const part = partOf(layout.parts, from);
  if (!part || partOf(layout.parts, name)) return layout;
  const entries = Object.entries(layout.parts ?? {});
  return withPartsOf(layout, Object.fromEntries(entries.flatMap((entry) => (
    entry[0] === from ? [entry, [name, structuredClone(part)]] : [entry]
  ))));
};

export { duplicatePart };
