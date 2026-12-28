/* @layer renderer-hud @kind component */
import { isHudArt } from '@rotp/hud';
import { pictureUrl } from '@app/hud/picture-url';
import { HudSprite } from '../../../../../primitives/HudSprite';
import type { SpriteArtProps } from '../HudNodeArt.type';

const SpriteArt = ({ spec, rect, displayScale, scale, spritesBase }: SpriteArtProps) => {
  const { file, outline } = spec;
  if (typeof file !== 'string') return null;
  return (
    <HudSprite
      src={pictureUrl(file, spritesBase)}
      width={rect.w * displayScale} height={rect.h * displayScale}
      outline={outline ?? !isHudArt(file)} scale={scale}
    />
  );
};

export { SpriteArt };
