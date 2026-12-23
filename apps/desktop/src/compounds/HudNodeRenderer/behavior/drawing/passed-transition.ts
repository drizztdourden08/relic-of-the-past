/* @layer renderer-hud @kind logic */
import type { HudNode, HudTransition } from '@rotp/hud';

const passedTransition = (node: HudNode, above: HudTransition | undefined): HudTransition | undefined => {
  const { states, transition } = node;
  if (!states?.length || !transition) return above;
  const { properties, duration, easing, when } = transition;
  const moves = properties.includes('scale') && !properties.includes('position');
  return { properties: moves ? [...properties, 'position'] : properties, duration, easing, when };
};

export { passedTransition };
