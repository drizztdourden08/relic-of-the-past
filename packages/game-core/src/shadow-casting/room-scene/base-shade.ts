/* @layer bridge-wasm @kind logic */
import type { StandingBase } from './room-scene.type';
import { BASE_FADE, BASE_FALL, BASE_ROUND, LEAST_BASE_SHADE, SIDE_WAY } from './room-scene.constants';

const beyond = (at: number, from: number, to: number): number => (at < from ? at - from : Math.max(0, at - to));

const baseShade = ({ left, right, top, bottom }: StandingBase, x: number, y: number): number => {
  const round = Math.min(BASE_ROUND, (right - left) / 2);
  const across = beyond(x, left + round, right - round), down = beyond(y, top + round, bottom - round);
  const far = Math.hypot(across, down), away = Math.max(0, far - round);
  if (away >= BASE_FADE) return 0;
  const turned = far === 0 ? 1 : (across * SIDE_WAY.across + down * SIDE_WAY.down) / far;
  return (1 - away / BASE_FADE) ** BASE_FALL * (LEAST_BASE_SHADE + (1 - LEAST_BASE_SHADE) * Math.min(1, Math.max(0, 0.5 + turned)));
};

export { baseShade };
