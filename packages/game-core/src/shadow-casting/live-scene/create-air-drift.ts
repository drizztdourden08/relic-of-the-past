/* @layer bridge-wasm @kind logic */
import { windNow } from '../../wind-now';
import { DRIFT_PICTURE_MS, DRIFT_SHARE, LONGEST_STEP_MS } from './live-scene.constants';
import type { AirDrift, LiveFrame } from './live-scene.type';

const createAirDrift = (): AirDrift => {
  const now = { x: 0, y: 0, time: -1 };
  return ({ core: { mainModule }, view: { left, top, width, height }, time }: LiveFrame) => {
    const middle = [left + width / 2, top + height / 2] as const;
    windNow.step({ time, mainModule, middle });
    const { x, y } = windNow.at(...middle), pictures = now.time < 0 ? 0 : Math.min(LONGEST_STEP_MS, Math.max(0, time - now.time)) / DRIFT_PICTURE_MS;
    now.x += x * DRIFT_SHARE * pictures;
    now.y += y * DRIFT_SHARE * pictures;
    now.time = time;
    return [now.x, now.y];
  };
};

export { createAirDrift };
