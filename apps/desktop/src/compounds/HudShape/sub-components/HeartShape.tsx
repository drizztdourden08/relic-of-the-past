/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudHeart } from '../../../primitives/HudHeart';
import { quantiseHeartFill } from '../behavior/quantise-heart-fill';
import { resolveOutline } from '../behavior/resolve-outline';
import type { HudShapeProps } from '../HudShape.type';

const HeartShape = ({ spec, scope, heartMode, scale }: HudShapeProps) => {
  const fill = resolveValue(spec.fill, scope);
  const drawn = heartMode === 'original' ? quantiseHeartFill(fill) : Math.min(Math.max(fill, 0), 1);
  return (
    <HudHeart
      fill={drawn} mode={heartMode} armor={resolveValue(spec.armor ?? 0, scope)} scale={scale} look={spec.look}
      colors={spec.colors} outline={resolveOutline(spec.outline, scope)}
    />
  );
};

export { HeartShape };
