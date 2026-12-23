/* @layer renderer-components @kind logic */
import { nodeId } from './node-id';
import type { HudRingContainer } from '@rotp/hud';

const newRing = (): HudRingContainer => ({
  kind: 'container',
  id: nodeId('ring'),
  layout: 'ring',
  size: { w: { px: 160 }, h: { px: 160 } },
  children: [],
});

export { newRing };
