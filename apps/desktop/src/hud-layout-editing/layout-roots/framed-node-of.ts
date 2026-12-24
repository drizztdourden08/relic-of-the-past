/* @layer renderer-components @kind logic */
import { isFrameId } from './is-frame-id';
import type { HudContainer, HudNode } from '@rotp/hud';

const framedNodeOf = (screen: HudContainer): HudNode => {
  const [only] = screen.children;
  return isFrameId(screen.id) && only ? only : screen;
};

export { framedNodeOf };
