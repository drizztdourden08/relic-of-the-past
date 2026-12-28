/* @layer shared-game @kind logic */
import type { PosePart, SpriteTargetRecord } from '../types';
import { characterCells } from './character-cells';
import type { CharacterPart, CharacterTargetSpec } from './character-target.type';

const partOf = ([cell, x, y, size, flip = '' as const]: CharacterPart): PosePart => ({
  cell,
  x,
  y,
  size,
  ...(flip.includes('x') ? { flipX: true as const } : {}),
  ...(flip.includes('y') ? { flipY: true as const } : {}),
});

const characterTarget = ({ cells, poses, animations, ...character }: CharacterTargetSpec): SpriteTargetRecord => ({
  ...character,
  cells: cells.flatMap(characterCells),
  poses: poses.map((parts, at) => ({ id: `pose-${at}`, label: `Pose ${at + 1}`, parts: parts.map(partOf) })),
  animations: animations.map((steps, at) => ({
    id: `animation-${at}`,
    label: `Animation ${at + 1}`,
    steps: steps.map(([pose, frames]) => ({ pose: `pose-${pose}`, frames })),
  })),
});

export { characterTarget };
