/* @layer renderer-hud @kind logic */
import { controlNodes } from '@rotp/hud';
import type { HudMenu, HudNode, HudPage } from '@rotp/hud';
import type { ElementTest } from '../LayoutMenuView.type';

const nodeShows = (node: HudNode, isWanted: ElementTest): boolean => {
  const shows = (one: HudNode): boolean => nodeShows(one, isWanted);
  if (node.kind === 'container') return node.children.some(shows);
  const { element } = node;
  if (isWanted(element)) return true;
  if (element.type === 'repeat') return shows(element.child);
  if (element.type === 'controls') return controlNodes(element).some(shows);
  if (element.type !== 'switch') return false;
  return element.cases.some((one) => shows(one.node)) || Boolean(element.otherwise && shows(element.otherwise));
};

const pageShows = ({ root, pages }: HudPage, isWanted: ElementTest): boolean =>
  Boolean(root && nodeShows(root, isWanted)) || Boolean(pages?.some((page) => pageShows(page, isWanted)));

const menuShowsElement = ({ shell, pages }: HudMenu, isWanted: ElementTest): boolean =>
  nodeShows(shell, isWanted) || pages.some((page) => pageShows(page, isWanted));

export { menuShowsElement };
