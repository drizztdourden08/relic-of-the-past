/* @layer renderer-components @kind logic */
import { nodeTitle } from '../node-name';
import type { Translate } from '../translate.type';
import { embeddedOf } from '../node-edits';
import { childrenOf } from './children-of';
import { rootsOf } from './roots-of';
import type { ModernSlot } from '@rotp/game-data';
import type { HudLayout, HudNode } from '@rotp/hud';

const crumbsTo = (node: HudNode, id: string, t: Translate, slots: readonly ModernSlot[]): string[] | null => {
  if (node.id === id) return [nodeTitle(node, t, slots)];
  for (const child of [...childrenOf(node), ...embeddedOf(node)]) {
    const below = crumbsTo(child, id, t, slots);
    if (below) return [nodeTitle(node, t, slots), ...below];
  }
  return null;
};

const breadcrumbOf = (doc: HudLayout, id: string, t: Translate, slots: readonly ModernSlot[]): string[] => {
  for (const root of rootsOf(doc)) {
    const crumbs = crumbsTo(root, id, t, slots);
    if (crumbs) return crumbs;
  }
  return [];
};

export { breadcrumbOf };
