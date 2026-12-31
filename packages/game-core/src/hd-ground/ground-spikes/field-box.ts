/* @layer bridge-wasm @kind logic */
import type { TileBox } from './ground-spikes.type';

const fieldBox = (field: readonly number[], cols: number, { ring, part }: { ring: number; part: number }): TileBox => {
  const xs = field.map((cell) => cell % cols), ys = field.map((cell) => Math.floor(cell / cols));
  const from = (at: number): number => Math.floor((at - ring) / part) * part, to = (at: number): number => (Math.floor((at + ring) / part) + 1) * part;
  return { left: from(Math.min(...xs)), top: from(Math.min(...ys)), right: to(Math.max(...xs)), bottom: to(Math.max(...ys)) };
};

export { fieldBox };
