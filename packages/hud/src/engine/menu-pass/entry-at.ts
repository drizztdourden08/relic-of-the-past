/* @layer shared-hud @kind logic */
import type { HudMenuTarget } from '../../menu/menu-state.type';
import type { HudNode } from '../../types/hud-node';
import { listNodes } from './list-nodes';

const entryAt = (root: HudNode, address: string): HudMenuTarget | null => {
  const [id = '', ...keys] = address.split('#');
  const list = listNodes(root).get(id);
  const entry = keys.at(-1);
  return list && entry !== undefined ? { list, entry } : null;
};

export { entryAt };
