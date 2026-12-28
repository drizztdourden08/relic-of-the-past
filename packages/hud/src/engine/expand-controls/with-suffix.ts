/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';

const withSuffix = (node: HudNode, suffix: string): HudNode => {
  const id = `${node.id}${suffix}`;
  if (node.kind === 'element') return { ...node, id };
  return { ...node, id, children: node.children.map((child) => withSuffix(child, suffix)) };
};

export { withSuffix };
