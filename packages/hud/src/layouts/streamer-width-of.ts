/* @layer shared-hud @kind logic */
import type { HudContainer } from '../types/hud-node';

const streamerWidthOf = (panel: HudContainer): number => {
  const width = panel.size?.w;
  return typeof width === 'object' && 'px' in width && typeof width.px === 'number' ? Math.max(0, width.px) : 0;
};

export { streamerWidthOf };
