/* @layer renderer-hud @kind logic */
import { GAME_ART } from './game-art.constants';

const registerGameArt = (pieces: Readonly<Record<string, string>>): void => {
  Object.entries(pieces).forEach(([name, url]) => GAME_ART.set(name, url));
};

export { registerGameArt };
