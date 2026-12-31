/* @layer bridge-wasm @kind logic */
import { FIGURE_FORGET_MS, FIGURE_NEAR_PX } from './light-source.constants';
import type { Body, FigureNames, NamedFigure } from './light-source.type';

const createFigureNames = (): FigureNames => {
  let known: NamedFigure[] = [], next = 0;
  const middleOf = ({ parts }: Body, { left, top }: { left: number; top: number }): [x: number, y: number] => [
    left + parts.reduce((sum, { x, size }) => sum + x + size / 2, 0) / parts.length, top + parts.reduce((sum, { y, size }) => sum + y + size / 2, 0) / parts.length,
  ];
  return (bodies, frame, time) => {
    const free = new Set(known.filter(({ lastSeen }) => time - lastSeen < FIGURE_FORGET_MS));
    known = [...free];
    return bodies.map((body) => {
      if (!body.light.isPerFigure) return body;
      const [x, y] = middleOf(body, frame), awayOf = (one: NamedFigure): number => Math.hypot(one.x - x, one.y - y);
      const near = [...free].filter((one) => one.of === body.key && awayOf(one) < FIGURE_NEAR_PX).sort((one, other) => awayOf(one) - awayOf(other))[0];
      const named = near ?? { of: body.key, key: `${body.key}-${String(next++)}`, x, y, lastSeen: time };
      if (near) free.delete(near);
      else known.push(named);
      Object.assign(named, { x, y, lastSeen: time });
      return { ...body, key: named.key };
    });
  };
};

export { createFigureNames };
