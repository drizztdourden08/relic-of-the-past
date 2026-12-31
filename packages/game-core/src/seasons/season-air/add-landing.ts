/* @layer bridge-wasm @kind logic */
import type { Mover } from '../season-movers';
import { LANDING, STILL } from './season-air.constants';
import type { Air, Offset } from './season-air.type';

const addLanding = (air: Air, { landed, weight }: Mover, { across, down, square }: Offset): void => {
  const far = Math.sqrt(square) + STILL;
  if (landed === 0 || far >= LANDING.reach) return;
  const push = (1 - far / LANDING.reach) * Math.min(LANDING.most, landed * LANDING.perPx) * weight;
  air.x += across / far * push;
  air.y += down / far * push;
  air.up += push * LANDING.lift;
};

export { addLanding };
