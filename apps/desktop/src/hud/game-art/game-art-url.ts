/* @layer renderer-hud @kind logic */
import { EMPTY_PICTURE, GAME_ART, GAME_ART_FOLDER } from './game-art.constants';

const gameArtUrl = (file: string): string | null => (
  file.startsWith(GAME_ART_FOLDER) ? GAME_ART.get(file) ?? EMPTY_PICTURE : null
);

export { gameArtUrl };
