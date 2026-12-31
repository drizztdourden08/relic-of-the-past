/* @layer bridge-wasm @kind logic */
import { createWindCourse } from './create-wind-course';
import {
  BENDS, DEGREES, FIRST_LENGTH, LONGEST_STEP_MS, MOST_STRENGTH, PEAKS, PHASE_ROUND, REST_SHARE, RUN_PX, SHOWER_STEPS, STEADY_BREEZE, STRONG_FROM, STRONG_SECONDS, WAVE_POWER, WAVER, WAVES,
  WEAK_SECONDS,
} from './wind-now.constants';
import type { Pair, Wind, WindAir, WindClock } from './wind-now.type';

const peakOf = (strength: number): number => {
  const low = Math.floor(Math.min(MOST_STRENGTH - 1, Math.max(0, strength))), here = PEAKS[low] ?? 0;
  return here + ((PEAKS[low + 1] ?? here) - here) * (strength - low);
};

const secondsOf = (strength: number): number =>
  WEAK_SECONDS + (STRONG_SECONDS - WEAK_SECONDS) * Math.min(1, Math.max(0, strength - 1) / (STRONG_FROM - 1));

const waverAt = (time: number): number =>
  WAVER.degrees * (WAVER.slowShare * Math.sin(time / WAVER.slowMs) + (1 - WAVER.slowShare) * Math.sin(time / WAVER.quickMs));

const createWind = (): Wind => {
  const course = createWindCourse(), phases: [number, number, number] = [0, 0, 0];
  const state: { air: WindAir; middle: Pair; time: number; length: number } =
    { air: { strength: 0, angle: 0, way: [1, 0], peak: 0, wave: 0 }, middle: [0, 0], time: -1, length: FIRST_LENGTH };

  const waveAt = (along: number): number => {
    const sum = WAVES.reduce((total, { share, rate }, at) => total + share * Math.sin(2 * Math.PI * ((phases[at] ?? 0) - along * rate / state.length)), 0);
    return Math.max(0, 0.5 + 0.5 * sum) ** WAVE_POWER;
  };

  const alongAt = (x: number, y: number): number => {
    const { air: { way }, middle } = state, side = y * way[0] - x * way[1];
    return BENDS.reduce((total, { depth, width, shift }) => total + depth * Math.sin(side / width + shift), (x - middle[0]) * way[0] + (y - middle[1]) * way[1]);
  };

  const runOn = (way: Pair, strength: number, { time, middle }: WindClock): void => {
    const passed = state.time < 0 ? 0 : Math.min(LONGEST_STEP_MS, Math.max(0, time - state.time)) / 1000, seconds = secondsOf(strength);
    const moved = ((middle[0] - state.middle[0]) * way[0] + (middle[1] - state.middle[1]) * way[1]) / state.length;
    WAVES.forEach(({ rate }, at) => { phases[at] = ((phases[at] ?? 0) + (passed / seconds - moved) * rate) % PHASE_ROUND; });
    state.length = seconds * (RUN_PX.calm + strength * RUN_PX.perStep);
    state.middle = middle;
    state.time = time;
  };

  return {
    now: () => state.air,
    next: (clock) => {
      if (clock.time === state.time) return state.air;
      const wanted = clock.isSteady ? STEADY_BREEZE : course(clock.seed, clock.hours), angle = wanted.angle + waverAt(clock.time);
      const strength = Math.min(MOST_STRENGTH, wanted.strength + SHOWER_STEPS * clock.shower), way: Pair = [Math.cos(angle / DEGREES), Math.sin(angle / DEGREES)];
      state.air = { ...state.air, way };
      runOn(way, strength, clock);
      state.air = { strength, angle, way, peak: peakOf(strength), wave: waveAt(0) };
      return state.air;
    },
    at: (x, y) => {
      const { way, peak } = state.air, wave = waveAt(alongAt(x, y)), speed = peak * (REST_SHARE + (1 - REST_SHARE) * wave);
      return { x: way[0] * speed, y: way[1] * speed, wave };
    },
    uniforms: () => ({ u_windWay: state.air.way, u_windMiddle: state.middle, u_windPhase: phases, u_windSize: [state.length, state.air.peak, state.air.strength] }),
  };
};

export { createWind };
