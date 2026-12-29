/* @layer shared-game @kind constants */
import type { StartGear } from './start-of-game.type';

const NO_START_GEAR: StartGear = { items: [], bombs: 0, arrows: 0, rupees: 0, extra: false, from: 'file' };

export { NO_START_GEAR };
