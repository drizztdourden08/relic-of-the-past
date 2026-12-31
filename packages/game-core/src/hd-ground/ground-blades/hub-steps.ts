/* @layer bridge-wasm @kind logic */
import type { HubPoint } from './ground-blades.type';
import { hubPoint } from './hub-point';
import { HUB, HUB_PART, HUB_SAMPLES, HUB_SIDE, HUB_SPIKES, HUB_STEPS, HUB_WAYS } from './hub-steps.constants';

const MIDDLE = HUB_SIDE / 2;
const STEP_TURN = Math.PI * 2 / HUB_SPIKES / HUB_STEPS;

const codeOf = ({ part, angle }: HubPoint): number => part * HUB_WAYS + ((Math.round(angle / (Math.PI * 2) * HUB_WAYS) % HUB_WAYS) + HUB_WAYS) % HUB_WAYS;

const pixelCode = (x: number, y: number, turn: number): number => {
  const counts = new Map<number, number>();
  for (let sample = 0; sample < HUB_SAMPLES * HUB_SAMPLES; sample += 1) {
    const at = [x + ((sample % HUB_SAMPLES) + 0.5) / HUB_SAMPLES - MIDDLE, y + (Math.floor(sample / HUB_SAMPLES) + 0.5) / HUB_SAMPLES - MIDDLE] as const, point = hubPoint(at, turn);
    if (point.part !== HUB_PART.none) counts.set(codeOf(point), (counts.get(codeOf(point)) ?? 0) + 1);
  }
  const all = [...counts.values()].reduce((sum, count) => sum + count, 0);
  if (all < HUB.least * HUB_SAMPLES * HUB_SAMPLES) return 0;
  return [...counts].reduce((most, one) => (one[1] > most[1] ? one : most))[0];
};

const stepPicture = (step: number): Uint8Array => {
  const shape = Uint8Array.from({ length: HUB_SIDE * HUB_SIDE }, (_, at) => pixelCode(at % HUB_SIDE, Math.floor(at / HUB_SIDE), step * STEP_TURN));
  const isShape = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < HUB_SIDE && y < HUB_SIDE && (shape[y * HUB_SIDE + x] ?? 0) > 0;
  return shape.map((code, at) => {
    const x = at % HUB_SIDE, y = Math.floor(at / HUB_SIDE), isBeside = isShape(x - 1, y) || isShape(x + 1, y) || isShape(x, y - 1) || isShape(x, y + 1);
    return code === 0 && isBeside ? HUB_PART.outline * HUB_WAYS : code;
  });
};

const hubSteps = (): Uint8Array => {
  const all = new Uint8Array(HUB_SIDE * HUB_SIDE * HUB_STEPS);
  for (let step = 0; step < HUB_STEPS; step += 1) all.set(stepPicture(step), step * HUB_SIDE * HUB_SIDE);
  return all;
};

export { hubSteps };
