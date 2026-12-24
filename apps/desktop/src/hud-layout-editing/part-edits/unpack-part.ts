/* @layer renderer-components @kind logic */
import { editRoot, focusRoot } from '../layout-roots';
import { nodeById } from '../node-edits';
import { followAddresses } from './follow-addresses';
import { isPartUse } from './is-part-use';
import { swapNode } from './swap-node';
import { unpackedNode } from './unpacked-node';
import type { LayoutChange } from '../layout-roots';
import type { PartUsePlace } from './part-edits.type';

const unpackPart = ({ rootKey, useId }: PartUsePlace): LayoutChange => (layout) => {
  const use = nodeById(focusRoot(layout, rootKey), useId);
  const next = use && isPartUse(use) ? unpackedNode(layout, rootKey, use) : null;
  if (!next) return layout;
  return followAddresses(layout, editRoot(layout, rootKey, (current) => swapNode(current, useId, next)));
};

export { unpackPart };
