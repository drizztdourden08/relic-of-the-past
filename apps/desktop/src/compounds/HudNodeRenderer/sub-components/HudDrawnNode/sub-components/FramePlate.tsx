/* @layer renderer-hud @kind component */
import { TILE, resolveValue } from '@rotp/hud';
import type { HudFrame } from '@rotp/hud';
import { PauseBorderBox } from '../../../../../primitives/PauseBorderBox';
import { backgroundCss } from '../../../behavior/background-css';
import { frameTile } from '../behavior/frame-tile';
import { BORDER_TILE } from './FramePlate.constants';
import type { DrawnPartProps } from '../HudDrawnNode.type';

const FramePlate = ({ placed, surface, frame }: DrawnPartProps & { frame: HudFrame }) => {
  const { scale, dataScope, spritesBase } = surface;
  const { rect, node } = placed;
  const zoom = (resolveValue(frame.size ?? TILE, dataScope) / TILE) * placed.scale * scale;
  const tile = frameTile(BORDER_TILE * zoom);
  if (tile <= 0) return null;
  const tilesIn = (length: number): number => Math.max(0, Math.round(length * scale) / tile - 2);

  return (
    <PauseBorderBox
      color={frame.art === 'grey' ? 'gray' : frame.art}
      cols={tilesIn(rect.w)}
      rows={tilesIn(rect.h)}
      scale={tile / BORDER_TILE} spritesBase={spritesBase} atOrigin
      fill={backgroundCss(node.style?.background, dataScope)}
    />
  );
};

export { FramePlate };
