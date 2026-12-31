/* @layer bridge-wasm @kind logic */
import type { HubPoint, HubWanted } from './ground-blades.type';
import { hubPoint } from './hub-point';
import { HUB_MIDDLE, HUB_PART, HUB_PICTURES, HUB_SAMPLES, HUB_SIDE, HUB_STEPS, HUB_WAYS, RESTING_HUB, STEP_TURN, TURNING_HUB } from './hub-steps.constants';

const codeOf = ({ part, angle }: HubPoint): number => part * HUB_WAYS + ((Math.round(angle / (Math.PI * 2) * HUB_WAYS) % HUB_WAYS) + HUB_WAYS) % HUB_WAYS;

const pixelCode = (x: number, y: number, { turn, shape }: HubWanted): number => {
  const counts = new Map<number, number>();
  for (let sample = 0; sample < HUB_SAMPLES * HUB_SAMPLES; sample += 1) {
    const at = [x + ((sample % HUB_SAMPLES) + 0.5) / HUB_SAMPLES - HUB_MIDDLE, y + (Math.floor(sample / HUB_SAMPLES) + 0.5) / HUB_SAMPLES - HUB_MIDDLE] as const, point = hubPoint(at, turn, shape);
    if (point.part !== HUB_PART.none) counts.set(codeOf(point), (counts.get(codeOf(point)) ?? 0) + 1);
  }
  const all = [...counts.values()].reduce((sum, count) => sum + count, 0);
  if (all < shape.least * HUB_SAMPLES * HUB_SAMPLES) return 0;
  return [...counts].reduce((most, one) => (one[1] > most[1] ? one : most))[0];
};

const hubPicture = (wanted: HubWanted): Uint8Array => {
  const picture = Uint8Array.from({ length: HUB_SIDE * HUB_SIDE }, (_, at) => pixelCode(at % HUB_SIDE, Math.floor(at / HUB_SIDE), wanted));
  const isShape = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < HUB_SIDE && y < HUB_SIDE && (picture[y * HUB_SIDE + x] ?? 0) > 0;
  return picture.map((code, at) => {
    const x = at % HUB_SIDE, y = Math.floor(at / HUB_SIDE), isBeside = isShape(x - 1, y) || isShape(x + 1, y) || isShape(x, y - 1) || isShape(x, y + 1);
    return code === 0 && isBeside ? HUB_PART.outline * HUB_WAYS : code;
  });
};

const hubSteps = (): Uint8Array => {
  const all = new Uint8Array(HUB_SIDE * HUB_SIDE * HUB_PICTURES);
  for (let step = 0; step < HUB_STEPS; step += 1) all.set(hubPicture({ turn: step * STEP_TURN, shape: TURNING_HUB }), step * HUB_SIDE * HUB_SIDE);
  all.set(hubPicture({ turn: 0, shape: RESTING_HUB }), HUB_STEPS * HUB_SIDE * HUB_SIDE);
  return all;
};

export { hubSteps };
