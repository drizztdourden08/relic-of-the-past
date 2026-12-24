/* @layer renderer-components @kind logic */
import { PART_FRAME_ID } from './layout-roots.constants';
import type { HudContainer, HudNode } from '@rotp/hud';

const partFrame = (node: HudNode): HudContainer => ({
  kind: 'container',
  id: PART_FRAME_ID,
  direction: 'column',
  align: 'center',
  justify: 'center',
  children: [node],
});

export { partFrame };
