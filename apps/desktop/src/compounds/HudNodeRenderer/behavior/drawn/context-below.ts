/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import type { NodeContext } from './drawn-node.type';
import { innerClip } from './inner-clip';

const contextBelow = (placed: PlacedNode, above: NodeContext, inMenu: boolean): NodeContext => {
  const { node, rect } = placed;
  const clip = innerClip(placed, above.clip);
  if (!inMenu) return { clip };
  const moves = node.animation?.filter(({ property }) => property !== 'width' && property !== 'height');
  return {
    clip,
    transition: node.transition ?? above.transition,
    animation: moves?.length ? { rect, animations: moves } : above.animation,
  };
};

export { contextBelow };
