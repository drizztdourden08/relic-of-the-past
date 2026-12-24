/* @layer shared-hud @kind logic */
import type { MenuPageRoot } from '../../engine/engine.type';
import type { MenuGround } from '../moment.type';

const pageRootAt = ({ chain }: MenuGround, level: number): MenuPageRoot | null => {
  const at = chain.findIndex((page, depth) => depth >= level && page.root !== undefined);
  const root = chain[at]?.root;
  return root ? { root, level: at } : null;
};

export { pageRootAt };
