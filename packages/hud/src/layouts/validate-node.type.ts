/* @layer shared-hud @kind types */
import type { HudElementSpec } from '../types/hud-node';
import type { NodeContext } from './node-context.type';
import type { NodeValidator } from './validate-container';

type SpecReader = (value: Record<string, unknown>, path: string, ctx: NodeContext) => HudElementSpec | null;

type NodeSpecReader = (
  value: Record<string, unknown>, path: string, ctx: NodeContext, validateNode: NodeValidator,
) => HudElementSpec | null;

export type { NodeSpecReader, SpecReader };
