/* @layer bridge-wasm @kind logic */
import type { WorldPoint } from './flight.type';

const lengthsOf = (points: readonly WorldPoint[]): Float64Array => {
  const lengths = new Float64Array(points.length);
  for (let at = 1; at < points.length; at += 1) {
    const now = points[at], before = points[at - 1];
    lengths[at] = (lengths[at - 1] ?? 0) + (now && before ? Math.hypot(now.x - before.x, now.y - before.y) : 0);
  }
  return lengths;
};

export { lengthsOf };
