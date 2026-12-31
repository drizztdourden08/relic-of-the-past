/* @layer bridge-wasm @kind logic */
import { BAKE_RULES, ROOM_RULES } from './ground-bake.constants';
import type { BakeRule, GroundBake } from './ground-bake.type';

const rulesFor = ({ parts, isRoom }: Pick<GroundBake, 'parts' | 'isRoom'>): BakeRule[] => (isRoom ? ROOM_RULES : BAKE_RULES).filter(({ part }) => !part || parts[part]);

export { rulesFor };
