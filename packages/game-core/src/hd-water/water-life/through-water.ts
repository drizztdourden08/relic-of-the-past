/* @layer bridge-wasm @kind logic */
import { MOVE_MS } from './water-life.constants';
import type { BodyPast, LifeFrame } from './water-life.type';

const throughWater = ({ way, speed }: Pick<BodyPast, 'way' | 'speed'>, places: LifeFrame['places']): Pick<BodyPast, 'way' | 'speed'> => {
  const [flowX, flowY] = places.map(({ ground }) => ground.flow).find(([x, y]) => x !== 0 || y !== 0) ?? [0, 0];
  if (flowX === 0 && flowY === 0) return { way, speed };
  const across = way[0] * speed - (flowX * MOVE_MS) / 1000, down = way[1] * speed - (flowY * MOVE_MS) / 1000, pace = Math.hypot(across, down);
  return pace > 0 ? { way: [across / pace, down / pace], speed: pace } : { way, speed: 0 };
};

export { throughWater };
