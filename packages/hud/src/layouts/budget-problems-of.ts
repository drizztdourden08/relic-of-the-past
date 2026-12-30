/* @layer shared-hud @kind logic */
import { MAX_EXPANDED_NODES } from '../data/expand-limits.constants';
import { ISSUE } from './issue-texts';
import { worstCaseNodeCount } from './validate-expand-budget';
import { worstMenuCount } from './worst-menu-count';
import type { HudNode } from '../types/hud-node';
import type { Issues } from './issue-texts';
import type { LayoutRoots } from './validate-layout.type';

const countOf = (root: HudNode | null | undefined): number => (root ? worstCaseNodeCount(root) : 0);

const budgetProblemsOf = ({ screen, notices, streamer, menu, quick, files }: LayoutRoots): Issues => {
  const counts = [
    ['layout.screen', countOf(screen) + countOf(notices?.node) + countOf(streamer)],
    ['layout.menu', menu ? worstMenuCount(menu) : 0],
    ['layout.quick', countOf(quick?.root)],
    ['layout.files', files ? worstMenuCount(files) : 0],
  ] as const;
  return counts.filter(([, count]) => count > MAX_EXPANDED_NODES).map(([path, count]) => (
    { path, message: ISSUE.tooManyNodes(count, MAX_EXPANDED_NODES) }
  ));
};

export { budgetProblemsOf };
