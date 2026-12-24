/* @layer renderer-components @kind logic */
import { renameIds } from '@rotp/hud';
import { editRoot, focusRoot, partNameOfKey } from '../layout-roots';
import { nodeById } from '../node-edits';
import { copiedInputs } from './copied-inputs';
import { followAddresses } from './follow-addresses';
import { innerNames } from './inner-names';
import { partOf } from './part-of';
import { splitPlacement } from './split-placement';
import { swapNode } from './swap-node';
import type { HudPartTree } from '@rotp/hud';
import type { LayoutChange } from '../layout-roots';
import type { MakePartInput } from './part-edits.type';

const makePart = ({ rootKey, id, name }: MakePartInput): LayoutChange => (layout) => {
  const doc = focusRoot(layout, rootKey);
  const source = nodeById(doc, id);
  if (!source || source === doc.screen || partOf(layout.parts, name)) return layout;
  const { placement, look } = splitPlacement(source);
  const tree = { ...look, id, kind: source.kind };
  const node = renameIds(tree, innerNames(tree, [])) as HudPartTree;
  const { inputs, with: given } = copiedInputs(node, partOf(layout.parts, partNameOfKey(rootKey) ?? ''));
  const element = { type: 'part' as const, name, ...(given && { with: given }) };
  const used = editRoot(layout, rootKey, (current) => (
    swapNode(current, id, { ...placement, kind: 'element', id, element })
  ));
  return followAddresses(layout, { ...used, parts: { ...used.parts, [name]: { ...(inputs && { inputs }), node } } });
};

export { makePart };
