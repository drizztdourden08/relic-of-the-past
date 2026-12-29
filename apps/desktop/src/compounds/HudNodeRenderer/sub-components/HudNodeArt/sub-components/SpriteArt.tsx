/* @layer renderer-hud @kind component */
import { HUD_ART, isHudArt } from '@rotp/hud';
import { pictureUrl } from '@app/hud/picture-url';
import { wholeDots } from '@app/hud/whole-dots';
import { HudSprite } from '../../../../../primitives/HudSprite';
import type { SpriteArtProps } from '../HudNodeArt.type';

const SpriteArt = ({ spec, rect, displayScale, scale, spritesBase }: SpriteArtProps) => {
  const { file, outline } = spec;
  if (typeof file !== 'string') return null;
  const isOurs = isHudArt(file);
  const lengthOf = (units: number): number => (isOurs ? wholeDots(units * displayScale) : units * displayScale);
  return (
    <HudSprite
      src={pictureUrl(file, spritesBase)}
      width={lengthOf(rect.w)} height={lengthOf(rect.h)}
      outline={outline ?? !isOurs} scale={scale} smooth={HUD_ART[file]?.ext !== undefined}
    />
  );
};

export { SpriteArt };
