/* @layer bridge-wasm @kind logic */
import type { Point } from '../sword-glow.type';

interface ArcPoint {
  at: Point;
  along: Point;
  out: Point;
  share: number;
}

const nearestTurn = (turn: number): number => turn - 2 * Math.PI * Math.round(turn / (2 * Math.PI));

const arcPoints = (body: Point, from: Point, to: Point, count: number): ArcPoint[] => {
  const polar = ([x, y]: Point) => ({ angle: Math.atan2(y - body[1], x - body[0]), far: Math.hypot(x - body[0], y - body[1]) });
  const start = polar(from), end = polar(to), turn = nearestTurn(end.angle - start.angle), way = Math.sign(turn);
  return Array.from({ length: count }, (_, at) => {
    const share = (at + Math.random()) / count, angle = start.angle + turn * share, far = start.far + (end.far - start.far) * share;
    const out: Point = [Math.cos(angle), Math.sin(angle)];
    return { at: [body[0] + out[0] * far, body[1] + out[1] * far], along: [-out[1] * way, out[0] * way], out, share };
  });
};

export { arcPoints };
