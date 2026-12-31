/* @layer bridge-wasm @kind logic */
import { HEADER } from './core-frame.constants';
import type { FrameCircle } from './core-frame.type';

const circleOf = (header: Int32Array): FrameCircle | null => {
  const [x = 0, y = 0, halfWidth = 0, halfHeight = 0] = header.subarray(HEADER.circle, HEADER.circle + 4);
  return halfWidth > 0 && halfHeight > 0 ? [x, y, halfWidth, halfHeight] : null;
};

export { circleOf };
