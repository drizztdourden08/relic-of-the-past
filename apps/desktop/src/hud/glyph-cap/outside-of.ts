/* @layer renderer-lib @kind logic */
import { itemAt } from '@app/checked-access';
import { HALF_ALPHA } from './glyph-cap.constants';

const outsideOf = (alpha: Float32Array, size: number): Uint8Array => {
  const outside = new Uint8Array(size * size);
  const waiting: number[] = [];
  const visit = (x: number, y: number): void => {
    const at = y * size + x;
    if (x < 0 || y < 0 || x >= size || y >= size || outside[at] || itemAt(alpha, at) >= HALF_ALPHA) return;
    outside[at] = 1;
    waiting.push(at);
  };

  for (let i = 0; i < size; i++) {
    visit(i, 0);
    visit(i, size - 1);
    visit(0, i);
    visit(size - 1, i);
  }
  for (let at = waiting.pop(); at !== undefined; at = waiting.pop()) {
    const x = at % size;
    const y = Math.floor(at / size);
    visit(x + 1, y);
    visit(x - 1, y);
    visit(x, y + 1);
    visit(x, y - 1);
  }
  return outside;
};

export { outsideOf };
