/* @layer bridge-wasm @kind logic */
import { SLANT, STILL, STORM } from './season-air.constants';
import type { Air, LiveBang } from './season-air.type';

const addStorm = (air: Air, { x, y, age }: LiveBang, place: { x: number; y: number }, own: number): void => {
  const across = place.x - x, down = (place.y - y) * SLANT, far = Math.hypot(across, down) + STILL;
  if (far > STORM.reach || far > STORM.start + age * STORM.perPicture) return;
  const force = (1 - far / STORM.ring) ** STORM.power * Math.exp(-age / STORM.fade);
  air.x += across / far * STORM.across * force;
  air.y += down / far * STORM.down * force;
  air.up += force * (age < STORM.early ? STORM.lift : STORM.late) * (0.6 + 0.8 * own);
};

export { addStorm };
