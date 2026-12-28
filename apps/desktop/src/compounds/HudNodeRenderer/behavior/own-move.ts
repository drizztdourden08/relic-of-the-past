/* @layer renderer-hud @kind logic */
import type { PlacedNode } from '@rotp/hud';
import type { PassedMove } from './drawn-node.type';

const ownMove = ({ id, node: { transition }, rect, slide }: PlacedNode): PassedMove | undefined => (
  transition?.enter || transition?.exit
    ? { owner: id, rect, slide, enter: transition.enter, exit: transition.exit }
    : undefined
);

export { ownMove };
