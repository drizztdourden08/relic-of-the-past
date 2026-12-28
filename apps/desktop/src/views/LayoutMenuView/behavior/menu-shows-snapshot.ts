/* @layer renderer-hud @kind logic */
import { controlNodes } from '@rotp/hud';
import type { HudMenu, HudNode, HudPage } from '@rotp/hud';

const showsSnapshot = (node: HudNode): boolean => {
  if (node.kind === 'container') return node.children.some(showsSnapshot);
  const { element } = node;
  if (element.type === 'snapshot') return true;
  if (element.type === 'repeat') return showsSnapshot(element.child);
  if (element.type === 'controls') return controlNodes(element).some(showsSnapshot);
  if (element.type !== 'switch') return false;
  return element.cases.some((one) => showsSnapshot(one.node)) || Boolean(element.otherwise && showsSnapshot(element.otherwise));
};

const pageShowsSnapshot = ({ root, pages }: HudPage): boolean =>
  Boolean(root && showsSnapshot(root)) || Boolean(pages?.some(pageShowsSnapshot));

const menuShowsSnapshot = ({ shell, pages }: HudMenu): boolean => showsSnapshot(shell) || pages.some(pageShowsSnapshot);

export { menuShowsSnapshot };
