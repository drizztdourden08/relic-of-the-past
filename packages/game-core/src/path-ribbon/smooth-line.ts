/* @layer bridge-wasm @kind logic */
import { CORNER_CUTS, LINE_STEP_PX, ROUND_PASSES, ROUND_REACH } from './path-ribbon.constants';
import type { RibbonPoint } from './path-ribbon.type';

const between = (a: RibbonPoint, b: RibbonPoint, share: number): RibbonPoint => ({ x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share });

const cutCorners = (line: readonly RibbonPoint[]): RibbonPoint[] => {
  const [first, last] = [line[0], line.at(-1)];
  if (!first || !last) return [];
  const cut = line.slice(1).flatMap((point, at) => {
    const before = line[at] ?? point;
    return [between(before, point, 0.25), between(before, point, 0.75)];
  });
  return [first, ...cut, last];
};

const evenSteps = (line: readonly RibbonPoint[]): RibbonPoint[] => {
  const [first, last] = [line[0], line.at(-1)];
  if (!first || !last) return [];
  const steps = [first];
  let left = LINE_STEP_PX;
  line.slice(1).forEach((point, at) => {
    const before = line[at] ?? point;
    const length = Math.hypot(point.x - before.x, point.y - before.y);
    let along = left;
    for (; along <= length; along += LINE_STEP_PX) steps.push(between(before, point, along / length));
    left = along - length;
  });
  return [...steps, last];
};

const round = (line: readonly RibbonPoint[]): RibbonPoint[] => line.map((_point, at) => {
  const reach = Math.min(ROUND_REACH, at, line.length - 1 - at);
  const near = line.slice(at - reach, at + reach + 1);
  const sum = near.reduce((total, { x, y }) => ({ x: total.x + x, y: total.y + y }), { x: 0, y: 0 });
  return { x: sum.x / near.length, y: sum.y / near.length };
});

const smoothLine = (points: readonly RibbonPoint[]): RibbonPoint[] => {
  let line: RibbonPoint[] = [...points];
  for (let pass = 0; pass < CORNER_CUTS; pass += 1) line = cutCorners(line);
  line = evenSteps(line);
  for (let pass = 0; pass < ROUND_PASSES; pass += 1) line = round(line);
  return line;
};

export { smoothLine };
