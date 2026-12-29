/* @layer renderer-components @kind logic */
import type { ShadowPart } from '@rotp/game-core';
import type { PartHandle } from './light-studio.type';
import { MIN_SIDE } from '../LightStudio.constants';

const dragPart = (part: ShadowPart, handle: PartHandle['id'] | 'move', step: { x: number; y: number }): Partial<ShadowPart> => {
  const dx = Math.round(step.x), dy = Math.round(step.y);
  if (handle === 'move') return { x: part.x + dx, y: part.y + dy };
  if (handle === 'front') return { front: Math.min(part.height - 1, Math.max(0, part.front - dy)) };
  const patch: Partial<ShadowPart> = {};
  if (handle.includes('w')) Object.assign(patch, { x: Math.min(part.x + dx, part.x + part.width - MIN_SIDE), width: Math.max(MIN_SIDE, part.width - dx) });
  if (handle.includes('e')) patch.width = Math.max(MIN_SIDE, part.width + dx);
  if (handle.startsWith('n')) Object.assign(patch, { y: Math.min(part.y + dy, part.y + part.height - MIN_SIDE), height: Math.max(MIN_SIDE, part.height - dy) });
  if (handle.startsWith('s')) patch.height = Math.max(MIN_SIDE, part.height + dy);
  return patch;
};

export { dragPart };
