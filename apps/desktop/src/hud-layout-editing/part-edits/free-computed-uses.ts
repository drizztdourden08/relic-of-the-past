/* @layer renderer-components @kind logic */
import { editRoot, focusRoot } from '../layout-roots';
import { nodeById, walkNodes } from '../node-edits';
import { computesAddress } from './computes-address';
import { isPartUse } from './is-part-use';
import { swapNode } from './swap-node';
import { unpackedNode } from './unpacked-node';
import type { HudLayout } from '@rotp/hud';
import type { Addresses, AddressInputs } from './part-edits.type';

const freeUse = (layout: HudLayout, key: string, id: string): HudLayout => {
  const use = nodeById(focusRoot(layout, key), id);
  const next = use && isPartUse(use) ? unpackedNode(layout, key, use) : null;
  return next ? editRoot(layout, key, (current) => swapNode(current, id, next)) : layout;
};

const freeComputedUses = (
  layout: HudLayout, moved: ReadonlyMap<string, Addresses>, inputs: AddressInputs,
): HudLayout => [...moved].filter(([, addresses]) => addresses.size > 0).reduce((done, [key, addresses]) => (
  walkNodes(focusRoot(done, key)).map(({ node }) => node).filter(isPartUse)
    .filter(({ element }) => computesAddress(done.parts, element, addresses, inputs))
    .reduce((next, { id }) => freeUse(next, key, id), done)
), layout);

export { freeComputedUses };
