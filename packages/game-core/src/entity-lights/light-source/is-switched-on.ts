/* @layer bridge-wasm @kind logic */
import type { EntityLight } from '../../entity-light-types';
import { MAGIC_BODY } from './light-source.constants';
import { lightSwitches } from './light-switches';

const isSwitchedOn = ({ isCarried, kind }: EntityLight): boolean => {
  if (isCarried) return lightSwitches.carriedLamps;
  return kind !== MAGIC_BODY || lightSwitches.magicLight;
};

export { isSwitchedOn };
