/* @layer bridge-wasm @kind logic */
import type { GroundBase } from '../height-scene';
import { CORNER_NORMAL, NO_LOOK } from './room-scene.constants';
import type { CornerLook, KeptPixel } from './room-scene.type';

const plainAt = ({ heights, normalX, normalY }: GroundBase, at: number): Omit<KeptPixel, 'faces'> =>
  ({ height: heights[at] ?? 0, normalX: normalX[at] ?? 0, normalY: normalY[at] ?? 0 });

const keptPixel = {
  wall: (plain: GroundBase, at: number, { ground, look }: { ground: number; look: CornerLook | null }): KeptPixel => {
    const { across, down, away, share } = look ?? NO_LOOK, { height, normalX, normalY } = plainAt(plain, at);
    return {
      height: height + ground, faces: away * share,
      normalX: normalX * (1 - share) + across * CORNER_NORMAL * share, normalY: normalY * (1 - share) + down * CORNER_NORMAL * share,
    };
  },
  floor: (plain: GroundBase, at: number, { level, share }: { level: number; share: number }): KeptPixel => {
    const { height, normalX, normalY } = plainAt(plain, at), rest = 1 - share;
    return { height: level + height * rest, normalX: normalX * rest, normalY: normalY * rest, faces: null };
  },
};

export { keptPixel };
