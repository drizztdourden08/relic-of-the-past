/* @layer shared-hud @kind logic */
import { nodesIn } from '../engine/menu-pass';
import type { HudMenu, HudPage } from '../types/hud-menu';
import type { HudNode } from '../types/hud-node';

const showsPage = (nodes: readonly HudNode[]): boolean =>
  nodes.some((node) => node.kind === 'element' && node.element.type === 'page');

const pageNodes = ({ root, pages = [] }: HudPage): HudNode[] => {
  const own = root ? nodesIn(root) : [];
  return !root || showsPage(own) ? [...own, ...pages.flatMap(pageNodes)] : own;
};

const menuNodes = ({ shell, pages, panels = [] }: HudMenu): HudNode[] => {
  const frame = nodesIn(shell);
  const beside = panels.flatMap(({ root }) => nodesIn(root));
  return [...frame, ...(showsPage(frame) ? pages.flatMap(pageNodes) : []), ...beside];
};

export { menuNodes };
