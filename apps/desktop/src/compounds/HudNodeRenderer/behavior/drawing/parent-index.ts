/* @layer renderer-hud @kind logic */
import type { HudNode } from '@rotp/hud';
import type { TreeEntry } from './node-drawing.type';

const holds = (entry: TreeEntry | undefined, node: HudNode): boolean =>
  entry?.placed.node.kind === 'container' && entry.placed.node.children.includes(node);

const parentIndex = (tree: readonly TreeEntry[], trail: number[], node: HudNode): number => {
  while (trail.length) {
    const last = trail.at(-1) ?? -1;
    if (holds(tree[last], node)) return last;
    trail.pop();
  }
  return -1;
};

export { parentIndex };
