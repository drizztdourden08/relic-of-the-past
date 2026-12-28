/* @layer shared-hud @kind logic */
import { worstCaseNodeCount } from './validate-expand-budget';
import type { HudMenu, HudPage } from '../types/hud-menu';

const worstPageCount = (pages: readonly HudPage[] = []): number => pages.reduce((worst, { root, pages: inner }) => {
  const below = worstPageCount(inner);
  return Math.max(worst, below, root ? worstCaseNodeCount(root, below) : 0);
}, 0);

const worstMenuCount = ({ shell, pages, panels = [] }: HudMenu): number => Math.max(
  worstCaseNodeCount(shell, worstPageCount(pages)), ...panels.map(({ root }) => worstCaseNodeCount(root)),
);

export { worstMenuCount };
