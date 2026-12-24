/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';
import { nestedNodes } from './nested-nodes';

const nodesIn = (node: HudNode): HudNode[] => [node, ...nestedNodes(node).flatMap(nodesIn)];

export { nodesIn };
