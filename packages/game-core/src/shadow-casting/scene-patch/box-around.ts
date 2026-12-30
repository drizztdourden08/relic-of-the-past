/* @layer bridge-wasm @kind logic */
import type { TileBox } from './scene-patch.type';

const boxAround = (boxes: readonly TileBox[]): TileBox => ({
  left: Math.min(...boxes.map(({ left }) => left)), top: Math.min(...boxes.map(({ top }) => top)),
  right: Math.max(...boxes.map(({ right }) => right)), bottom: Math.max(...boxes.map(({ bottom }) => bottom)),
});

export { boxAround };
