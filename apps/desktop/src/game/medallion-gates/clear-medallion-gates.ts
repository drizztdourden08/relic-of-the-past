/* @layer bridge-wasm @kind logic */
import { VANILLA_MEDALLIONS } from '@rotp/randomizer';
import { armMedallionGates } from './arm-medallion-gates';

const clearMedallionGates = (): void => armMedallionGates({ medallions: VANILLA_MEDALLIONS });

export { clearMedallionGates };
