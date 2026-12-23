/* @layer shared-hud @kind types */
import type { HudNode } from '../../types/hud-node';
import type { NodeContext } from '../node-context.type';

type NodeValidator = (value: unknown, path: string, ctx: NodeContext) => HudNode | null;

interface BuildContainerOptions<Own extends object> {
  value: Record<string, unknown>;
  path: string;
  ctx: NodeContext;
  validateNode: NodeValidator;
  own: Own;
}

export type { BuildContainerOptions, NodeContext, NodeValidator };
