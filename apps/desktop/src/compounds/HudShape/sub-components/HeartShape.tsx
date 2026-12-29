/* @layer renderer-hud @kind component */
import { resolveValue } from '@rotp/hud';
import { HudHeart } from '../../../primitives/HudHeart';
import { drawnFill } from '../behavior/drawn-fill';
import { resolveOutline } from '../behavior/resolve-outline';
import type { HudShapeProps } from '../HudShape.type';

const HeartShape = ({ spec, scope, heartMode, scale }: HudShapeProps) => (
  <HudHeart
    fill={drawnFill(spec, scope, heartMode)} mode={heartMode} armor={resolveValue(spec.armor ?? 0, scope)} scale={scale}
    look={spec.look === 'flat' ? 'flat' : 'glossy'} colors={spec.colors} outline={resolveOutline(spec.outline, scope)}
  />
);

export { HeartShape };
