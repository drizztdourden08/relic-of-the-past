/* @layer renderer-hud @kind logic */
import type { CSSProperties } from 'react';
import type { PlacedNode } from '@rotp/hud';
import type { NodeContext } from './drawn-node.type';

const passedOrigin = ({ node, rect }: PlacedNode, { animation }: NodeContext, scale: number): CSSProperties => {
  if (!animation || node.animation?.[0] !== animation.animations[0]) return {};
  const x = animation.rect.x + animation.rect.w / 2 - rect.x;
  const y = animation.rect.y + animation.rect.h / 2 - rect.y;
  return { transformOrigin: `${x * scale}px ${y * scale}px` };
};

export { passedOrigin };
