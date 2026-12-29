/* @layer renderer-hud @kind logic */
import { HUD_ART, isHudArt } from '@rotp/hud';
import { publicAsset } from '@app/public-asset/public-asset';

const pictureUrl = (file: string, spritesBase: string): string => (
  isHudArt(file) ? publicAsset(`hud-${file}.${HUD_ART[file]?.ext ?? 'svg'}`) : `${spritesBase}${file}.png`
);

export { pictureUrl };
