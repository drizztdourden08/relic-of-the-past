/* @layer renderer-hud @kind logic */
import { gateTruthy } from '@rotp/hud';
import type { HudNode } from '@rotp/hud';
import type { StyleScope } from '../hud-node-style.type';
import type { NodeLook } from './node-drawing.type';

const lookOf = (node: HudNode, scope: StyleScope): NodeLook => {
  const base: NodeLook = { style: node.style };
  return (node.states ?? [])
    .filter((state) => gateTruthy(state.if, scope))
    .reduce<NodeLook>((look, state) => ({
      opacity: state.opacity ?? look.opacity,
      scale: state.scale ?? look.scale,
      color: state.color ?? look.color,
      style: state.style ? { ...look.style, ...state.style } : look.style,
    }), base);
};

export { lookOf };
