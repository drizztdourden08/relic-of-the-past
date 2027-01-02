/* @layer bridge-wasm @kind logic */
import type { HubPoint, HubStep } from './ground-blades.type';
import { hubPoint } from './hub-point';
import { HUB_MIDDLE, HUB_PART, HUB_PICTURES, HUB_SIDE, HUB_STEPS, HUB_WAYS } from './hub-steps.constants';

const codeOf = ({ part, angle }: HubPoint): number => (part === HUB_PART.none ? 0 : part * HUB_WAYS + ((Math.round(angle / (Math.PI * 2) * HUB_WAYS) % HUB_WAYS) + HUB_WAYS) % HUB_WAYS);

const hubPicture = (step: HubStep): Uint8Array => {
  const picture = Uint8Array.from({ length: HUB_SIDE * HUB_SIDE }, (_, at) => codeOf(hubPoint([at % HUB_SIDE - HUB_MIDDLE, Math.floor(at / HUB_SIDE) - HUB_MIDDLE], step)));
  const isShape = (x: number, y: number): boolean => x >= 0 && y >= 0 && x < HUB_SIDE && y < HUB_SIDE && (picture[y * HUB_SIDE + x] ?? 0) > 0;
  return picture.map((code, at) => {
    const x = at % HUB_SIDE, y = Math.floor(at / HUB_SIDE), isBeside = isShape(x - 1, y) || isShape(x + 1, y) || isShape(x, y - 1) || isShape(x, y + 1);
    return code === 0 && isBeside ? HUB_PART.outline * HUB_WAYS : code;
  });
};

const hubSteps = (): Uint8Array => {
  const all = new Uint8Array(HUB_SIDE * HUB_SIDE * HUB_STEPS);
  HUB_PICTURES.forEach((step, at) => all.set(hubPicture(step), at * HUB_SIDE * HUB_SIDE));
  return all;
};

export { hubSteps };
