/* @layer shared-hud @kind logic */
import { enterRepeat } from '../menu-pass/enter-repeat';
import { withSuffix } from './with-suffix';
import type { HudNode } from '../../types/hud-node';
import type { ControlsPass } from './expand-controls.type';

const drawLook = (
  { state, expandNode }: ControlsPass, look: HudNode, key: string, own: Readonly<Record<string, number>>,
): HudNode[] => {
  const { pass, scope } = state;
  const inner = pass && enterRepeat(pass, look, key);
  const nodes = expandNode(look, { ...state, scope: { ...scope, ...own }, insideRepeat: true, pass: inner });
  return pass ? nodes : nodes.map((node) => withSuffix(node, `#${key}`));
};

export { drawLook };
