/* @layer renderer-hud @kind logic */
import { publicAsset } from '@app/public-asset/public-asset';
import { DRAWN_PIECES, EMPTY_PICTURE, GAME_ART } from './game-art.constants';
import { isGameArt } from './is-game-art';

const withoutGame = (file: string): string => (DRAWN_PIECES.has(file) ? publicAsset(`hud-${file}.svg`) : EMPTY_PICTURE);

const gameArtUrl = (file: string): string | null => (
  isGameArt(file) ? GAME_ART.get(file) ?? withoutGame(file) : null
);

export { gameArtUrl };
