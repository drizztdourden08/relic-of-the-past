/* @layer renderer-hud @kind logic */
import type { HudTransition, PlacedNode } from '@rotp/hud';
import type { NodeContext } from './drawn-node.type';
import { innerClip } from './inner-clip';
import { ownMove } from './own-move';

const lasting = (transition: HudTransition | undefined): HudTransition | undefined => (
  transition && { ...transition, enter: undefined, exit: undefined }
);

const contextBelow = (placed: PlacedNode, above: NodeContext, inMenu: boolean): NodeContext => {
  const { node, rect } = placed;
  const clip = innerClip(placed, above.clip);
  const move = ownMove(placed) ?? above.move;
  if (!inMenu) return { clip, move };
  const moves = node.animation?.filter(({ property }) => property !== 'width' && property !== 'height');
  return {
    clip,
    move,
    transition: lasting(node.transition) ?? above.transition,
    animation: moves?.length ? { rect, animations: moves } : above.animation,
  };
};

export { contextBelow };
