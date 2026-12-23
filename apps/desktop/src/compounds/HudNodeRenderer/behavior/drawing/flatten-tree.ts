/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import { parentIndex } from './parent-index';
import type { TreeEntry } from './node-drawing.type';

type Pages = Readonly<Record<number, readonly PlacedNode[]>>;

const pageLevelOf = ({ node }: PlacedNode): number | null =>
  (node.kind === 'element' && node.element.type === 'page' ? node.element.level ?? 0 : null);

const flattenTree = (
  nodes: readonly PlacedNode[], pages: Pages = {}, tree: TreeEntry[] = [], openLevels: readonly number[] = [],
): readonly TreeEntry[] => {
  const outlet = tree.length - 1;
  const trail: number[] = [];

  nodes.forEach((placed) => {
    const found = parentIndex(tree, trail, placed.node);
    const isPageRoot = found < 0 && outlet >= 0;
    tree.push({ placed, parent: isPageRoot ? outlet : found, isPageRoot });
    trail.push(tree.length - 1);

    const level = pageLevelOf(placed);
    if (level === null || openLevels.includes(level)) return;
    flattenTree(pages[level] ?? [], pages, tree, [...openLevels, level]);
  });
  return tree;
};

export { flattenTree };
