/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudNode, Value } from '@rotp/hud';
import type { StyleScope } from '../hud-node-style.type';

const growthOf = (node: HudNode, wanted: Value | undefined, scope: StyleScope): number => {
  if (wanted === undefined) return 1;
  return resolveValue(wanted, scope) / (resolveValue(node.scale ?? 1, scope) || 1);
};

export { growthOf };
