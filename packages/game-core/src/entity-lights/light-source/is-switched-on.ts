/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { lightSwitches } from '../../light-switches';

const isSwitchedOn = ({ isCarried }: EntityLight): boolean => (isCarried ? lightSwitches.carriedLamps : lightSwitches.magicLight);

export { isSwitchedOn };
