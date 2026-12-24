/* @layer renderer-components @kind logic */
import { PART_FRAME_ID } from './layout-roots.constants';
import type { HudContainer, HudNode } from '@rotp/hud';

const partFrame = (node: HudNode, id: string = PART_FRAME_ID): HudContainer => ({
  kind: 'container',
  id,
  direction: 'column',
  align: 'center',
  justify: 'center',
  children: [node],
});

export { partFrame };
