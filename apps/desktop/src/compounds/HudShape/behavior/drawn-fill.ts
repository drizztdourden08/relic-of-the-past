/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { HudShapeProps } from '../HudShape.type';
import { quantiseHeartFill } from './quantise-heart-fill';

const drawnFill = (spec: HudShapeProps['spec'], scope: HudShapeProps['scope'], mode: HudShapeProps['heartMode']): number => {
  const fill = resolveValue(spec.fill, scope);
  if (spec.shape === 'heart' && mode === 'original') return quantiseHeartFill(fill);
  return Math.min(Math.max(fill, 0), 1);
};

export { drawnFill };
