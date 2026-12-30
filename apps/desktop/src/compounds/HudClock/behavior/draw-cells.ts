/* @layer renderer-hud @kind logic */
const drawCells = (ctx: CanvasRenderingContext2D, rows: readonly string[], { x, y, paint }: { x: number; y: number; paint: string }): void => {
  ctx.fillStyle = paint;
  rows.forEach((row, down) => [...row].forEach((sign, across) => {
    if (sign === '#') ctx.fillRect(x + across, y + down, 1, 1);
  }));
};

export { drawCells };
