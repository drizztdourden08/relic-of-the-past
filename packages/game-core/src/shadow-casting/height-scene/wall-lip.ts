/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { GroundBase } from './height-scene.type';

type LaidLip = Pick<GroundBase, 'heights' | 'normalX' | 'normalY'> & { faces: Float32Array };

const nextWall = (faces: Float32Array, from: number, step: number): number | undefined =>
  Array.from({ length: TILE_PX }, (_, row) => from + row * step).find((at) => (faces[at] ?? 0) > 0);

const wallLip = (laid: LaidLip, faces: Float32Array, { top, width }: { top: number; width: number }): void => {
  const above = nextWall(faces, top - width, -width), below = nextWall(faces, top, width);
  if (above === undefined || below === undefined) return;
  for (let at = above + width; at < below; at += width) {
    for (const part of [laid.heights, laid.normalX, laid.normalY]) part[at] = part[below] ?? 0;
    laid.faces[at] = (faces[below] ?? 0) + (below - at) / width;
  }
};

export { wallLip };
