/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { lightSwitches } from '../../light-switches';
import { FIRES, POE_LANTERN } from './light-source.constants';

const isSwitchedOn = ({ id, isCarried, kind }: EntityLight): boolean => {
  if (isCarried || kind === POE_LANTERN) return lightSwitches.carriedLamps;
  return FIRES.has(kind ?? id) || lightSwitches.magicLight;
};

export { isSwitchedOn };
