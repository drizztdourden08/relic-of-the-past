/* @layer bridge-wasm @kind logic */
import type { GroundParts } from '../ground-surfaces';
import { BAKE_RULES } from './ground-bake.constants';
import type { BakeRule } from './ground-bake.type';

const rulesFor = (parts: GroundParts): BakeRule[] => BAKE_RULES.filter(({ part }) => !part || parts[part]);

export { rulesFor };
