/* @layer renderer-components @kind logic */
import type { TreeNode } from '@drizztdourden08/tessera/composites';
import type { GroupNode } from '@rotp/game-data';
import type { CheckRow, GroupNodeLook } from '../ChecksTracker.type';

const treeNodeOf = (node: GroupNode, look: GroupNodeLook, within = '', path = ''): TreeNode<CheckRow> => ({
  key: `${within}${node.key}`,
  label: look.labelOf(node),
  meta: look.metaOf(node),
  children: node.children.map((child) => treeNodeOf(child, look, path, `${path}${child.key}/`)),
  items: look.rowsOf(node.checks),
});

export { treeNodeOf };
