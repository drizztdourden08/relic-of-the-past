/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { Value } from '@rotp/hud';
import type { StyleScope } from '../hud-node-style.type';
import type { DrawState, TreeEntry } from './node-drawing.type';

const share = (value: Value, scope: StyleScope): number => Math.min(1, Math.max(0, resolveValue(value, scope)));

const ownOpacity = ({ placed, isPageRoot }: TreeEntry, parent: DrawState | undefined, scope: StyleScope): number => {
  const above = parent && !isPageRoot ? parent.source.opacity : 1;
  return above > 0 ? placed.opacity / above : share(placed.node.opacity ?? 1, scope);
};

const nodeOpacity = (
  entry: TreeEntry, parent: DrawState | undefined, wanted: Value | undefined, scope: StyleScope,
): number => {
  const own = wanted === undefined ? ownOpacity(entry, parent, scope) : share(wanted, scope);
  return (parent?.drawn.opacity ?? 1) * own;
};

export { nodeOpacity };
