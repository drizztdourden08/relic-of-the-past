/* @layer bridge-wasm @kind logic */
import { HOLE_CORE } from './windows.constants';

const thickOnly = (isHole: Uint8Array, width: number): Uint8Array => {
  const thick = new Uint8Array(isHole.length), rows = isHole.length / width;
  const block = (cell: number): number[] => Array.from({ length: HOLE_CORE * HOLE_CORE }, (_, at) => cell + Math.floor(at / HOLE_CORE) * width + (at % HOLE_CORE));
  for (let row = 0; row + HOLE_CORE <= rows; row += 1) {
    for (let col = 0; col + HOLE_CORE <= width; col += 1) {
      const cells = block(row * width + col);
      if (cells.every((cell) => isHole[cell] === 1)) for (const cell of cells) thick[cell] = 1;
    }
  }
  return thick;
};

const widestHole = (isHole: Uint8Array, width: number): number[] => {
  const left = thickOnly(isHole, width);
  let widest: number[] = [];
  for (const first of left.keys()) {
    if (left[first] !== 1) continue;
    const hole = [first];
    left[first] = 0;
    for (const cell of hole) {
      for (const next of [cell % width > 0 ? cell - 1 : -1, cell % width < width - 1 ? cell + 1 : -1, cell - width, cell + width]) {
        if (left[next] !== 1) continue;
        left[next] = 0;
        hole.push(next);
      }
    }
    if (hole.length > widest.length) widest = hole;
  }
  return widest;
};

export { widestHole };
