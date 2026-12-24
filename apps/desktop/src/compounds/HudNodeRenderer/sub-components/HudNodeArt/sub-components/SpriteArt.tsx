/* @layer renderer-hud @kind component */
import { HudSprite } from '../../../../../primitives/HudSprite';
import type { SpriteArtProps } from '../HudNodeArt.type';

const SpriteArt = ({ spec, rect, displayScale, scale, spritesBase }: SpriteArtProps) => {
  const { file, outline = true } = spec;
  if (typeof file !== 'string') return null;
  return (
    <HudSprite
      src={`${spritesBase}${file}.png`}
      width={rect.w * displayScale} height={rect.h * displayScale}
      outline={outline} scale={scale}
    />
  );
};

export { SpriteArt };
