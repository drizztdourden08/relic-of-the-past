/* @layer renderer-hud @kind component */
import { TILE, resolveValue } from '@rotp/hud';
import type { HudFrame } from '@rotp/hud';
import { PauseBorderBox } from '../../../../../primitives/PauseBorderBox';
import { backgroundCss } from '../../../behavior/background-css';
import { BORDER_TILE } from './FramePlate.constants';
import type { DrawnPartProps } from '../HudDrawnNode.type';

const FramePlate = ({ placed, surface, frame }: DrawnPartProps & { frame: HudFrame }) => {
  const { scale, dataScope, spritesBase } = surface;
  const { rect, node } = placed;
  const zoom = (resolveValue(frame.size ?? TILE, dataScope) / TILE) * placed.scale * scale;
  const tile = Math.round(BORDER_TILE * zoom);
  if (tile <= 0) return null;

  return (
    <PauseBorderBox
      color={frame.art === 'grey' ? 'gray' : frame.art}
      cols={Math.max(0, (rect.w * scale) / tile - 2)}
      rows={Math.max(0, (rect.h * scale) / tile - 2)}
      scale={zoom} spritesBase={spritesBase} atOrigin
      fill={backgroundCss(node.style?.background, dataScope)}
    />
  );
};

export { FramePlate };
