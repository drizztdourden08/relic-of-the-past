/* @layer bridge-wasm @kind logic */
import type { WalkWayOut } from '../routes/walk-routes.type';
import type { BorderRun, ExitPass } from './exits.type';

const seamWays = ({ side, lines, from, to }: BorderRun, { ground, base }: ExitPass): WalkWayOut[] =>
  Array.from({ length: to - from + 1 }, (_unused, at) => from + at).flatMap((lane): WalkWayOut[] => {
    const [inner, outer] = lines.map((line) => (side.axis === 'row'
      ? ground.routes.nodeAt(base.row + line, base.col + lane)
      : ground.routes.nodeAt(base.row + lane, base.col + line)));
    if (!inner || !outer) return [];
    const edge = inner.edges.find(({ to: next }) => next === outer.index);
    return edge ? [{ node: inner, walk: side.walk, edge }] : [];
  });

export { seamWays };
