/* @layer bridge-wasm @kind logic */
import { weatherNow } from '../../hd-weather/weather-now';
import { windNow } from '../../wind-now';
import { LEAN, LONGEST_STEP_MS, PICTURE_MS, RAIN_LOWERS, TRAIL_MS, TRAIL_POINTS } from './fire-air.constants';
import type { AirStep, FireAir, PathPoint } from './fire-air.type';

const pathAt = (path: readonly PathPoint[], time: number): PathPoint | undefined => path.findLast((point) => point.time <= time) ?? path[0];

const trailOf = (path: readonly PathPoint[], now: PathPoint): Float32Array => Float32Array.from(Array.from({ length: TRAIL_POINTS }, (_, at) => {
  const past = pathAt(path, now.time - (at * TRAIL_MS) / (TRAIL_POINTS - 1)) ?? now;
  return [now.x - past.x, now.y - past.y];
}).flat());

const createFireAir = (): ((step: AirStep) => FireAir) => {
  const state: { path: PathPoint[]; lean: number } = { path: [], lean: 0 };
  return (step) => {
    windNow.step(step);
    const { time, middle } = step, wind = windNow.at(...middle), last = state.path.at(-1) ?? { time, x: 0, y: 0 };
    const passed = Math.min(LONGEST_STEP_MS, Math.max(0, time - last.time)), pictures = passed / PICTURE_MS;
    const now: PathPoint = { time, x: last.x + wind.x * pictures, y: last.y + wind.y * pictures };
    const wanted = Math.max(-LEAN.most, Math.min(LEAN.most, wind.x * LEAN.share));
    state.lean += (wanted - state.lean) * (1 - Math.exp(-passed / LEAN.softMs));
    state.path = [...state.path.filter((point) => time - point.time <= TRAIL_MS * 1.1 && point.time < time), now];
    return { trail: trailOf(state.path, now), lean: state.lean, tall: 1 - RAIN_LOWERS * weatherNow.latest().rain };
  };
};

export { createFireAir };
