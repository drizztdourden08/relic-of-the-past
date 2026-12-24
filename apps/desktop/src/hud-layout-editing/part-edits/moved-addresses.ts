/* @layer renderer-components @kind logic */
import { layoutRootsOf } from '../layout-roots';
import { resolvedIdsOf } from './resolved-ids-of';
import type { HudLayout } from '@rotp/hud';
import type { Addresses } from './part-edits.type';

const movedAddresses = (before: HudLayout, after: HudLayout): ReadonlyMap<string, Addresses> => {
  const newIds = new Map(layoutRootsOf(after).map((root) => [root.key, resolvedIdsOf(after, root.node)]));
  return new Map(layoutRootsOf(before).map((root) => {
    const from = resolvedIdsOf(before, root.node);
    const to = newIds.get(root.key) ?? [];
    const pairs = from.length === to.length ? from.map((id, at) => [id, to[at] ?? id] as const) : [];
    return [root.key, new Map(pairs.filter(([id, next]) => id !== next))];
  }));
};

export { movedAddresses };
