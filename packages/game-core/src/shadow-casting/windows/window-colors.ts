/* @layer bridge-wasm @kind logic */
import { hexColor } from './hex-color';
import { LAST_WINDOW, WARM, WINDOW_LIMIT } from './windows.constants';
import type { SceneWindows } from './windows.type';

const squared = (color: string): number[] => hexColor(color).map((part) => part * part);

const windowColors = ({ lights }: SceneWindows, levels: readonly number[], lamps: number): Float32Array => {
  const list = new Float32Array(WINDOW_LIMIT * 4);
  for (const [at, { color, strength }] of lights.entries()) list.set([...(color === null ? [-1, 0, 0] : squared(color)), (levels[at + 1] ?? 0) * strength], (at + 1) * 4);
  list.set([...squared(WARM), Math.min(1, lamps)], LAST_WINDOW * 4);
  return list;
};

export { windowColors };
