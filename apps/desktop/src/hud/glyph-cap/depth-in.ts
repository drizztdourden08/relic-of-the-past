/* @layer renderer-lib @kind logic */
import { itemAt } from '@app/checked-access';
import { DEPTH_STEPS } from './depth-in.constants';

const depthIn = (body: Float32Array, size: number): Float32Array => {
  const depth = body.map((cover) => (cover >= 1 ? Infinity : cover));
  const near = (x: number, y: number): number => (x < 0 || y < 0 || x >= size || y >= size ? 0 : itemAt(depth, y * size + x));
  const sweep = (toward: 1 | -1): void => {
    for (let n = 0; n < size * size; n++) {
      const at = toward === 1 ? n : size * size - 1 - n;
      const x = at % size;
      const y = Math.floor(at / size);
      depth[at] = DEPTH_STEPS.reduce(
        (least, [dx, dy, far]) => Math.min(least, near(x + dx * toward, y + dy * toward) + far), itemAt(depth, at),
      );
    }
  };
  sweep(1);
  sweep(-1);
  return depth;
};

export { depthIn };
