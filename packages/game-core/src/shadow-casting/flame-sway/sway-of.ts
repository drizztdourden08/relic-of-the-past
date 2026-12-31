/* @layer bridge-wasm @kind logic */
import { BREATH, CALM, DIP, PACE, SWAY_PX, WAVES } from './flame-sway.constants';
import type { FlameNow, SlowWave, Sway } from './flame-sway.type';

const shareOf = (phase: number, factor: number): number => (phase * factor) % 1;

const waveOf = (waves: readonly SlowWave[], time: number, phase: number): number =>
  waves.reduce((sum, { seconds, share }, at) => sum + share * Math.sin(2 * Math.PI * (time / seconds + shareOf(phase, 17.3 + at * 41.9))), 0);

const dipOf = (time: number, phase: number): number => {
  const since = (time + phase * DIP.every) % DIP.every;
  return since < DIP.lasts ? DIP.depth * Math.sin((Math.PI * since) / DIP.lasts) ** 2 : 0;
};

const swayOf = (phase: number, { amount, time }: FlameNow): Sway => {
  if (amount <= 0) return CALM;
  const own = time * (PACE.least + PACE.spread * shareOf(phase, 7.7));
  return {
    x: amount * SWAY_PX.x * waveOf(WAVES.x, own, shareOf(phase, 3.1)),
    y: amount * SWAY_PX.y * waveOf(WAVES.y, own, shareOf(phase, 5.3)),
    reach: 1 + amount * BREATH.reach * waveOf(WAVES.reach, own, shareOf(phase, 11.9)),
    strength: 1 + amount * (BREATH.strength * waveOf(WAVES.strength, own, shareOf(phase, 13.7)) - dipOf(own, phase)),
  };
};

export { swayOf };
