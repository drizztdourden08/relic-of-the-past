/* @layer bridge-wasm @kind logic */
import { riseColumn } from './rise-column';

const risesOf = (ground: Uint8Array, width: number): Uint8Array => {
  const rise = new Uint8Array(ground.length), height = ground.length / width;
  for (let x = 0; x < width; x += 1) riseColumn(ground, rise, { x, width, height });
  return rise;
};

export { risesOf };
