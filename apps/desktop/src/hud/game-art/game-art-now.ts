/* @layer renderer-hud @kind logic */
import { GAME_ART } from './game-art.constants';

const gameArtNow = (): Record<string, string> => Object.fromEntries(GAME_ART);

export { gameArtNow };
