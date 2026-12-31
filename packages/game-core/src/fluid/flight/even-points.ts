/* @layer bridge-wasm @kind logic */
import type { WorldPoint } from './flight.type';
import { ORIGIN } from './flight.constants';
import { lengthsOf } from './lengths-of';

const between = (from: WorldPoint, to: WorldPoint, share: number): WorldPoint => {
  const part = Math.min(1, Math.max(0, share));
  return { x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part };
};

const evenPoints = (points: readonly WorldPoint[], shares: readonly number[]): WorldPoint[] => {
  const lengths = lengthsOf(points), wholeLength = lengths.at(-1) ?? 0, lengthAt = (at: number): number => lengths[at] ?? 0;
  let at = 1;
  return shares.map((share) => {
    const wanted = share * wholeLength;
    while (at < points.length - 1 && lengthAt(at) < wanted) at += 1;
    const from = points[at - 1] ?? ORIGIN, step = lengthAt(at) - lengthAt(at - 1);
    return between(from, points[at] ?? from, step > 0 ? (wanted - lengthAt(at - 1)) / step : 0);
  });
};

export { evenPoints };
