/* @layer renderer-hud @kind logic */
import type { HudEnterExitTransition, PlacedNode } from '@rotp/hud';

const transitionSpecOf = (placed: PlacedNode | undefined, entering: boolean): HudEnterExitTransition | undefined => {
  const transition = placed?.node.transition;
  return entering ? transition?.enter : transition?.exit;
};

export { transitionSpecOf };
