/* @layer shared-game @kind logic */
import { RIDDLE_LOCATIONS } from '../../gba';
import { ITEM } from '../../item-ids';
import { all, has } from '../rule-node-build';
import { compileRule } from '../rule-eval';
import { RIDDLE_NODES } from './riddle-nodes.constants';
import type { World } from '../../world.type';

const registerRiddles = (world: World): void => {
  RIDDLE_LOCATIONS.forEach((key, index) => {
    if (!world.locationsByKey.has(key)) return;
    world.locationRules.set(key, compileRule(all(has(ITEM.bugCatchingNet), ...RIDDLE_NODES.slice(0, index + 1))));
  });
};

export { registerRiddles };
