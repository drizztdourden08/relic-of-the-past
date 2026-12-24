/* @layer renderer-components @kind logic */
import { nodeIds } from '@rotp/hud';
import { freshName } from '../field-values';
import { PART_GROUP_ID } from './layout-roots.constants';
import type { HudContainer, HudNode } from '@rotp/hud';

const partTreeOf = ({ children }: HudContainer): HudNode => {
  const [only, ...more] = children;
  if (only && more.length === 0) return only;
  return { kind: 'container', id: freshName(PART_GROUP_ID, nodeIds(children)), direction: 'row', children };
};

export { partTreeOf };
