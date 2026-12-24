/* @layer renderer-components @kind logic */
import { embeddedOf } from '../node-edits';
import type { HudNode } from '@rotp/hud';

const childrenOf = (node: HudNode): readonly HudNode[] =>
  [...(node.kind === 'container' ? node.children : []), ...embeddedOf(node)];

const markedIds = (node: HudNode, marks: ReadonlySet<string>, isWithin = false): string[] => {
  const isMarked = isWithin || marks.has(node.id);
  const below = childrenOf(node).flatMap((child) => markedIds(child, marks, isMarked));
  return isMarked ? [node.id, ...below] : below;
};

export { markedIds };
