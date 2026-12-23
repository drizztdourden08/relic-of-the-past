/* @layer shared-hud @kind logic */
import { MAX_EXPANDED_NODES } from '../data/expand-limits.constants';
import { worstCaseNodeCount, worstMenuCount } from './validate-expand-budget';
import type { HudNode } from '../types/hud-node';
import type { LayoutRoots } from './validate-layout.type';

const countOf = (root: HudNode | null | undefined): number => (root ? worstCaseNodeCount(root) : 0);

const budgetProblemsOf = ({ screen, notices, streamer, menu, quick }: LayoutRoots): string[] => {
  const counts = [
    ['layout.screen', countOf(screen) + countOf(notices?.node) + countOf(streamer)],
    ['layout.menu', menu ? worstMenuCount(menu) : 0],
    ['layout.quick', countOf(quick?.root)],
  ] as const;
  return counts.filter(([, count]) => count > MAX_EXPANDED_NODES).map(([path, count]) => (
    `${path}: worst-case expansion is ${count} nodes, over the ${MAX_EXPANDED_NODES} limit - `
    + `a repeat's count or a switch's cases are drawing too much`
  ));
};

export { budgetProblemsOf };
