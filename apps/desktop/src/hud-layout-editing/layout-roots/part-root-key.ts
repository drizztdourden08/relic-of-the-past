/* @layer renderer-components @kind logic */
import { PARTS_SLOT, PART_NODE_SLOT } from './layout-roots.constants';

const partRootKey = (name: string): string => [PARTS_SLOT, name, PART_NODE_SLOT].join('.');

export { partRootKey };
