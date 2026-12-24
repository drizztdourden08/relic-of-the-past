/* @layer renderer-components @kind logic */
import { partOf } from './part-of';
import { withPartsOf } from './with-parts-of';
import type { HudPart } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';

const editPart = (name: string, change: (part: HudPart) => HudPart): LayoutChange => (layout) => {
  const part = partOf(layout.parts, name);
  return part ? withPartsOf(layout, { ...layout.parts, [name]: change(part) }) : layout;
};

export { editPart };
