/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { lightSwitches } from '../../light-switches';
import { MAGIC_BODY } from './light-source.constants';

const isSwitchedOn = ({ isCarried, kind }: EntityLight): boolean => {
  if (isCarried) return lightSwitches.carriedLamps;
  return kind !== MAGIC_BODY || lightSwitches.magicLight;
};

export { isSwitchedOn };
