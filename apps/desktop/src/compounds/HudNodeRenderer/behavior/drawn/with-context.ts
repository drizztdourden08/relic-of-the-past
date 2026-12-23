/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import type { NodeContext } from './drawn-node.type';

const withContext = (placed: PlacedNode, { transition, animation }: NodeContext): PlacedNode => {
  const { node } = placed;
  const passes = {
    ...(transition && !node.transition ? { transition } : {}),
    ...(animation && !node.animation?.length ? { animation: [...animation.animations] } : {}),
  };
  return Object.keys(passes).length ? { ...placed, node: { ...node, ...passes } } : placed;
};

export { withContext };
