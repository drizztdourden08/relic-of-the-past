/* @layer renderer-hud @kind logic */
import type { HudNode, HudTransition } from '@rotp/hud';

const ownTransition = (node: HudNode, passed: HudTransition | undefined): HudTransition | undefined => {
  if (!node.transition) return passed;
  return node.states?.length && passed ? { ...node.transition, properties: passed.properties } : node.transition;
};

export { ownTransition };
