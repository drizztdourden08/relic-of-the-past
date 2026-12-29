/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { PixelBox } from './height-scene.type';

const openGround = (area: AreaPixels, box: PixelBox, ground: ReadonlySet<number>): Uint8Array => {
  const { x, y, width, height } = box;
  const open = new Uint8Array(width * height);
  const isGround = (cell: number): boolean =>
    ground.has(area.entries[(y + Math.floor(cell / width)) * area.width + x + (cell % width)] ?? 0);
  const waiting: number[] = [];
  const visit = (cell: number): void => {
    if (open[cell] === 1 || !isGround(cell)) return;
    open[cell] = 1;
    waiting.push(cell);
  };
  for (let col = 0; col < width; col += 1) {
    visit(col);
    visit((height - 1) * width + col);
  }
  for (let row = 0; row < height; row += 1) {
    visit(row * width);
    visit(row * width + width - 1);
  }
  for (let cell = waiting.pop(); cell !== undefined; cell = waiting.pop()) {
    const col = cell % width, row = Math.floor(cell / width);
    if (col > 0) visit(cell - 1);
    if (col < width - 1) visit(cell + 1);
    if (row > 0) visit(cell - width);
    if (row < height - 1) visit(cell + width);
  }
  return open;
};

export { openGround };
