/* @layer renderer-hud @kind logic */
import type { MarkInk, MarkPath } from './mark-paths.type';

const shapes = new Map<string, Path2D>();

const shapeOf = (path: string): Path2D => {
  const known = shapes.get(path);
  if (known) return known;
  const fresh = new Path2D(path);
  shapes.set(path, fresh);
  return fresh;
};

const drawMark = (ctx: CanvasRenderingContext2D, paths: readonly MarkPath[], ink: MarkInk): void => {
  ctx.lineJoin = 'round';
  paths.forEach(({ path, fill, line, width = 1 }) => {
    const shape = shapeOf(path);
    if (fill) {
      ctx.fillStyle = ink[fill];
      ctx.fill(shape);
    }
    if (!line) return;
    ctx.strokeStyle = ink[line];
    ctx.lineWidth = width;
    ctx.stroke(shape);
  });
};

export { drawMark };
