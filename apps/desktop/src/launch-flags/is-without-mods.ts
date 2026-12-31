/* @layer renderer-lib @kind logic */
import { startupFlag } from './startup-flag';

const isWithoutMods = (): boolean => startupFlag('no-mods') === true;

export { isWithoutMods };
