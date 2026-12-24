/* @layer shared-hud @kind logic */
import { nodeIds } from './node-ids';
import { renameIds } from './rename-ids';
import { INNER_ID_MARK } from './with-parts.constants';
import type { Fields } from './with-parts.type';

const ownIds = (tree: Fields, useId: string): Fields => {
  const names = new Map(nodeIds(tree).map((id) => [id, `${useId}${INNER_ID_MARK}${id}`]));
  if (typeof tree.id === 'string') names.set(tree.id, useId);
  return renameIds(tree, names) as Fields;
};

export { ownIds };
