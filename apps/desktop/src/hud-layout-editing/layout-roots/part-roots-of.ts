/* @layer renderer-components @kind logic */
import { isHudNode } from '../node-edits';
import { PARTS_SLOT, PART_LABEL, PART_NODE_SLOT } from './layout-roots.constants';
import { partFrame } from './part-frame';
import { partRootKey } from './part-root-key';
import type { HudLayout } from '@rotp/hud';
import type { LayoutRoot } from './layout-roots.type';

const partRootsOf = (layout: HudLayout): readonly LayoutRoot[] =>
  Object.entries(layout.parts ?? {}).flatMap(([name, { node }]) => (isHudNode(node) ? [{
    key: partRootKey(name), path: [PARTS_SLOT, name, PART_NODE_SLOT], label: PART_LABEL,
    node: partFrame(node), part: name,
  }] : []));

export { partRootsOf };
