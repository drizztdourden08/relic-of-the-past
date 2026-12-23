/* @layer renderer-components @kind logic */
import type { HudNode, PlacedNode } from '@rotp/hud';
import { embeddedOf } from '../../node-edits';
import { baseId } from '../../node-marks/base-id';
import type { MenuScreen, MenuTrouble } from './menu-trouble.type';
import { pathToPage } from './path-to-page';

const drawsItself = (node: HudNode): boolean => embeddedOf(node).length === 0;

const unplacedScreen = (chain: readonly MenuScreen[], placed: readonly PlacedNode[]): MenuTrouble | null => {
  const ids = new Set(placed.map(({ id }) => baseId(id)));
  const at = chain.findIndex(({ root }) => !ids.has(root.id));
  const missing = chain[at];
  if (!missing) return null;

  const { key, level, root } = missing;
  const outer = chain[at - 1];
  if (!outer) return { code: 'hidden', screen: key, element: root.id };

  const path = pathToPage(outer.root, level);
  if (path.length === 0) return { code: 'no-page-slot', screen: outer.key, element: outer.root.id };
  const lost = path.find((node) => drawsItself(node) && !ids.has(node.id));
  return lost
    ? { code: 'hidden', screen: outer.key, element: lost.id }
    : { code: 'hidden', screen: key, element: root.id };
};

export { unplacedScreen };
