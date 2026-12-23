/* @layer renderer-components @kind logic */
import { nodeKind } from './new-node';
import { outlineRows } from './outline-rows';
import type { HudLayout, HudNode } from '@rotp/hud';
import type { OutlineRowModel } from '@app/views/HudLayoutEditor/sub-components/OutlinePanel.type';

const NONE: ReadonlySet<string> = new Set();

const matchingRows = (doc: HudLayout, query: string, titleOf: (node: HudNode) => string): OutlineRowModel[] => {
  const words = query.trim().toLocaleLowerCase();
  const isHit = ({ node }: OutlineRowModel): boolean =>
    [titleOf(node), node.id, nodeKind(node)].some((text) => text.toLocaleLowerCase().includes(words));

  let wantedDepth = -1;
  const kept = outlineRows(doc, NONE).reverse().filter((row) => {
    const isParentOfKept = row.depth === wantedDepth;
    if (isHit(row)) wantedDepth = row.depth - 1;
    else if (isParentOfKept) wantedDepth -= 1;
    else return false;
    return true;
  });
  return kept.reverse().map((row) => ({ ...row, hasChildren: false, collapsed: false }));
};

export { matchingRows };
