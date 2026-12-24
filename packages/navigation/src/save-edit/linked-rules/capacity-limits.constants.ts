/* @layer bridge-wasm @kind constants */
import type { CapacityLimit } from './linked-rule.type';

const BOMB_LIMIT: CapacityLimit = {
  fieldId: 'item.bombs', upgradesFieldId: 'counter.bomb-upgrades', ladder: [10, 15, 20, 25, 30, 35, 40, 50],
};

const ARROW_LIMIT: CapacityLimit = {
  fieldId: 'counter.arrows', upgradesFieldId: 'counter.arrow-upgrades', ladder: [30, 35, 40, 45, 50, 55, 60, 70],
};

export { ARROW_LIMIT, BOMB_LIMIT };
