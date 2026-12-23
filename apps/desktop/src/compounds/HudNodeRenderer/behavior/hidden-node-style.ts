/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import { resolveValue } from '@rotp/hud';
import type { PlacedNode } from '@rotp/hud';
import { HIDDEN_NODE_SCALE } from './hud-node-motion.constants';
import { transitionSpecOf } from './transition-spec';

const hiddenNodeStyle = (placed: PlacedNode | undefined, entering: boolean): CSSProperties => {
  const from = transitionSpecOf(placed, entering)?.scaleFrom ?? HIDDEN_NODE_SCALE;
  return { opacity: 0, transform: `scale(${resolveValue(from, {})})` };
};

export { hiddenNodeStyle };
