/* @layer shared-hud @kind logic */
import { checkKeys } from '../validate-box';
import { slotValueAt } from './slot-value-at';
import type { SpecReader } from '../validate-node.type';

const slotSpec: SpecReader = (value, path, ctx) => {
  checkKeys(value, ['type', 'index'], path, ctx.issues);
  const index = slotValueAt(value.index, `${path}.index`, ctx);
  return index === null ? null : { type: 'slot', index };
};

export { slotSpec };
