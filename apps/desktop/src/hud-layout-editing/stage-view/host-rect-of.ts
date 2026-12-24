/* @layer renderer-components @kind logic */
import type { PlacedNode, Rect, Size } from '@rotp/hud';

const hostRectOf = (placed: readonly PlacedNode[], id: string, view: Size): Rect => {
  const host = placed.find((entry) => entry.node.kind === 'container' && entry.node.children.some((child) => child.id === id));
  return host?.rect ?? { x: 0, y: 0, w: view.w, h: view.h };
};

export { hostRectOf };
