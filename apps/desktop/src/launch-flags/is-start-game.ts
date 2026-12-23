/* @layer renderer-lib @kind logic */
import { startupFlag } from './startup-flag';

const isStartGame = (): boolean => startupFlag('start-game') === true;

export { isStartGame };
