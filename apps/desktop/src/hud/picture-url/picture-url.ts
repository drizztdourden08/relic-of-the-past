/* @layer renderer-hud @kind logic */
import { HUD_ART, isHudArt } from '@rotp/hud';
import { publicAsset } from '@app/public-asset/public-asset';
import { gameArtUrl } from '../game-art';
import { PLAIN_URL } from './picture-url.constants';

const storedUrl = (file: string, spritesBase: string): string => (
  isHudArt(file) ? publicAsset(`hud-${file}.${HUD_ART[file]?.ext ?? 'svg'}`) : `${spritesBase}${file}.png`
);

const pictureUrl = (file: string, spritesBase: string): string => (
  file.startsWith(PLAIN_URL) ? file : gameArtUrl(file) ?? storedUrl(file, spritesBase)
);

export { pictureUrl };
