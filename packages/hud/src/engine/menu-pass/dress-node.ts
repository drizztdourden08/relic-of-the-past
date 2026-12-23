/* @layer shared-hud @kind logic */
import { bakeNode } from '../bake-values';
import { fillElement } from './fill-element';
import type { HudNode } from '../../types/hud-node';
import type { MenuState } from '../expand.type';

const dressNode = (node: HudNode, state: MenuState): HudNode => {
  const filled: HudNode = node.kind === 'element' ? { ...node, element: fillElement(node.element, state) } : node;
  return { ...bakeNode(filled, state.scope), id: `${node.id}${state.pass.suffix}` };
};

export { dressNode };
