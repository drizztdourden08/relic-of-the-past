/* @layer shared-hud @kind logic */
import { resolveValue } from '../../data/resolve-value';
import { withColor } from './with-color';
import type { HudNode, HudState } from '../../types/hud-node';
import type { Scope } from '../engine.type';

const merged = (node: HudNode, state: HudState): HudNode => withColor({
  ...node,
  ...(state.opacity !== undefined ? { opacity: state.opacity } : {}),
  ...(state.scale !== undefined ? { scale: state.scale } : {}),
  ...(state.style ? { style: { ...node.style, ...state.style } } : {}),
}, state.color);

const resolveStates = <N extends HudNode>(node: N, numbers: Scope): N => {
  if (!node.states) return node;
  const bare: HudNode = { ...node, states: undefined };
  return node.states
    .filter((state) => resolveValue({ from: 'data', expr: state.if }, numbers) !== 0)
    .reduce(merged, bare) as N;
};

export { resolveStates };
