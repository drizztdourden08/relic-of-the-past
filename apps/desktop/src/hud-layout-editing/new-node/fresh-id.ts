/* @layer renderer-components @kind logic */
import { hasGeneratedId } from './has-generated-id';
import { nodeId } from './node-id';
import type { HudNode } from '@rotp/hud';

const freshId = (node: HudNode, used: ReadonlySet<string>): string => {
  if (hasGeneratedId(node)) return nodeId(node.id.replace(/-[^-]*$/, ''));
  const stem = node.id.replace(/-\d+$/, '');
  let number = 2;
  while (used.has(`${stem}-${number}`)) number += 1;
  return `${stem}-${number}`;
};

export { freshId };
