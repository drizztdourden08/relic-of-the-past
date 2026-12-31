/* @layer renderer-lib @kind logic */
import { shiftAtStart } from './shift-at-start';
import { startupFlag } from './startup-flag';

const isWithoutMods = (): boolean => startupFlag('no-mods') === true || shiftAtStart.settle();

export { isWithoutMods };
