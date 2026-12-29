/* @layer renderer-components @kind logic */
import type { FoundObject, ShadowPart } from '@rotp/game-core';
import type { StagePoint } from './light-studio.type';
import { partRect } from './part-rect';
import type { StageHit } from './stage-tool.type';

const partAt = (found: FoundObject, { x, y }: StagePoint): ShadowPart | null => [...found.object.parts].reverse().find((part) => {
  const rect = partRect(found, part);
  return x >= rect.x && y >= rect.y && x < rect.x + rect.width && y < rect.y + rect.height;
}) ?? null;

const objectAt = (objects: readonly FoundObject[], at: StagePoint): StageHit | null => {
  for (const found of [...objects].reverse()) {
    const part = partAt(found, at);
    if (part) return { found, part };
  }
  return null;
};

export { objectAt };
