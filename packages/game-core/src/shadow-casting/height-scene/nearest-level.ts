/* @layer bridge-wasm @kind logic */
import { PIXELS_A_STEP, TILE_WAYS, WIDEST_FACE } from './height-scene.constants';
import type { CliffFaces, NearestRules, NearestSearch } from './height-scene.type';

const nearestLevel = ({ levels, pixels }: CliffFaces, wanted: Float32Array, { width, sideways, fits }: NearestRules): NearestSearch => {
  const across = new Int16Array(levels.length), down = new Int16Array(levels.length), far = new Float32Array(levels.length).fill(Infinity);
  const stepsX = TILE_WAYS.map(([x]) => x), stepsY = TILE_WAYS.map(([, y]) => y), steps = TILE_WAYS.map(([x, y]) => y * width + x);
  const isOpen = new Uint8Array(levels.length);
  let edge: number[] = [];
  const offer = (at: number, x: number, y: number, into: number[]): void => {
    const wide = x * sideways, tall = y > 0 ? y : y * sideways, cost = Math.sqrt(wide * wide + tall * tall);
    if (cost > WIDEST_FACE || cost >= (far[at] ?? 0) - 0.01) return;
    far[at] = cost;
    across[at] = x;
    down[at] = y;
    into.push(at);
  };
  for (const at of pixels) for (let way = 0; way < steps.length; way += 1) if (fits(at + (steps[way] ?? 0), at)) offer(at, stepsX[way] ?? 0, stepsY[way] ?? 0, edge);
  let isLoose = false;
  const mayTake = (at: number, want: number | undefined): boolean =>
    Number.isNaN(levels[at] ?? 0) && (isLoose ? isOpen[at] === 1 : wanted[at] === want);
  const loosen = (): void => {
    isLoose = true;
    for (const at of pixels) {
      if (far[at] === Infinity) isOpen[at] = 1;
      else if (steps.some((step) => Number.isNaN(levels[at + step] ?? 0) && far[at + step] === Infinity)) edge.push(at);
    }
  };
  const widen = (): number => {
    const next: number[] = [], done = edge.length;
    for (const from of edge) {
      const x = across[from] ?? 0, y = down[from] ?? 0, want = wanted[from];
      for (let way = 0; way < steps.length; way += 1) {
        const at = from - (steps[way] ?? 0);
        if (mayTake(at, want)) offer(at, x + (stepsX[way] ?? 0), y + (stepsY[way] ?? 0), next);
      }
    }
    edge = next;
    return done;
  };
  return () => {
    for (let done = 0; edge.length > 0 && done < PIXELS_A_STEP;) done += widen();
    if (edge.length > 0) return null;
    if (!isLoose) {
      loosen();
      if (edge.length > 0) return null;
    }
    for (const at of pixels) if (far[at] !== Infinity) far[at] = Math.hypot(across[at] ?? 0, down[at] ?? 0);
    return { across, down, far };
  };
};

export { nearestLevel };
