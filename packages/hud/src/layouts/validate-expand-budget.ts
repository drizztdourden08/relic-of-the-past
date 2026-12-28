/* @layer shared-hud @kind logic */
import { MAX_LIST_ENTRIES, MAX_REPEAT_COUNT } from '../data/expand-limits.constants';
import { SLOT_VARIABLE_LIMIT } from '../data/variables/slot-variables-table.constants';
import { controlNodes } from '../engine/control-nodes';
import type { HudNode, HudRepeatSpec } from '../types/hud-node';

const repeatWorstCase = ({ count, list }: HudRepeatSpec): number => {
  if (list) return list.max ?? MAX_LIST_ENTRIES;
  return typeof count === 'number' ? Math.max(0, Math.min(MAX_REPEAT_COUNT, Math.floor(count))) : MAX_REPEAT_COUNT;
};

const worstCaseNodeCount = (node: HudNode, pageCount = 0): number => {
  const inside = (child: HudNode): number => worstCaseNodeCount(child, pageCount);
  if (node.kind === 'container') return 1 + node.children.reduce((sum, child) => sum + inside(child), 0);
  const { element } = node;
  if (element.type === 'page') return 1 + pageCount;
  if (element.type === 'repeat') return repeatWorstCase(element) * inside(element.child);
  if (element.type === 'controls') {
    return SLOT_VARIABLE_LIMIT + controlNodes(element).reduce((sum, look) => sum + SLOT_VARIABLE_LIMIT * inside(look), 0);
  }
  if (element.type === 'switch') {
    const branches = [...element.cases.map((c) => c.node), ...(element.otherwise ? [element.otherwise] : [])];
    return 1 + branches.reduce((worst, branch) => Math.max(worst, inside(branch)), 0);
  }
  return 1;
};

export { worstCaseNodeCount };
