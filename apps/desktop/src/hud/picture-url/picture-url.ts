/* @layer renderer-hud @kind logic */
import { isHudArt } from '@rotp/hud';
import { publicAsset } from '@app/public-asset/public-asset';

const pictureUrl = (file: string, spritesBase: string): string => (
  isHudArt(file) ? publicAsset(`hud-${file}.svg`) : `${spritesBase}${file}.png`
);

export { pictureUrl };
