/* @layer bridge-wasm @kind logic */
import { BLACK_PICTURE, NOTHING, STANDING_NATURES, WALL_NATURES } from './room-scene.constants';
import type { GroundKind, PictureKind } from './room-scene.type';

const kindOf = (nature: number): PictureKind => {
  if (WALL_NATURES.has(nature)) return 'wall';
  return STANDING_NATURES.has(nature) ? 'standing' : 'floor';
};

const groundKinds = (natures: Uint8Array, pictures: readonly string[]): GroundKind[] => {
  const counts = new Map<string, Record<PictureKind, number>>();
  for (const [cell, picture] of pictures.entries()) {
    const count = counts.get(picture) ?? { ...NOTHING };
    count[kindOf(natures[cell] ?? 0)] += 1;
    counts.set(picture, count);
  }
  return pictures.map((picture, cell) => {
    if (picture === BLACK_PICTURE) return kindOf(natures[cell] ?? 0) === 'wall' ? 'wall' : 'black';
    const { wall, standing, floor } = counts.get(picture) ?? NOTHING;
    if (wall >= standing && wall >= floor) return 'wall';
    return standing > floor ? 'standing' : 'floor';
  });
};

export { groundKinds };
