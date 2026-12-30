/* @layer renderer-hud @kind logic */
import { GAME_ART_FOLDER } from './game-art.constants';

const isGameArt = (file: string): boolean => file.startsWith(GAME_ART_FOLDER);

export { isGameArt };
