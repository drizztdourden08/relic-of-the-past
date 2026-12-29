/* @layer bridge-wasm @kind logic */
import type { PartColumn, PartPlace } from './height-scene.type';

const partColumns = ({ part, x, y, covers }: PartPlace): PartColumn[] => {
  const columns: PartColumn[] = [];
  for (let col = x; col < x + part.width; col += 1) {
    let top = y;
    let bottom = y + part.height - 1;
    while (top <= bottom && !covers(col, top)) top += 1;
    while (bottom >= top && !covers(col, bottom)) bottom -= 1;
    if (bottom >= top) columns.push({ x: col, top, bottom });
  }
  return columns;
};

export { partColumns };
