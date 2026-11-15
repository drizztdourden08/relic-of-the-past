/* @layer renderer-lib @kind logic */
import { startupFlag } from './startup-flag';

const isStartFullscreen = (): boolean => startupFlag('start-fullscreen') === true;

export { isStartFullscreen };
