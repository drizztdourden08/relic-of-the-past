/* @layer bridge-wasm @kind logic */
const cellInside = ({ width, height }: { width: number; height: number }, x: number, y: number): number => (x < 0 || y < 0 || x >= width || y >= height ? -1 : y * width + x);

export { cellInside };
