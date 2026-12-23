/* @layer shared-hud @kind logic */
import type { HudNode } from '../../types/hud-node';
import type { ExpandState } from '../expand.type';

const enterNode = (node: HudNode, state: ExpandState): ExpandState => {
  const { pass, scope } = state;
  if (!pass || !node.focus || pass.menu.cursor.address === null) return state;
  const focused = pass.menu.cursor.address === `${node.id}${pass.suffix}` ? 1 : 0;
  return { ...state, scope: { ...scope, focused } };
};

export { enterNode };
