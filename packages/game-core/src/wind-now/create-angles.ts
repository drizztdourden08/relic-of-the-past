/* @layer bridge-wasm @kind logic */
import { turnOfHour } from './turn-of-hour';
import { windDice } from './wind-dice';
import { FULL_TURN, TURNS } from './wind-now.constants';

const createAngles = (seed: number): ((hour: number) => number) => {
  const now = { hour: -1, angle: 0 };
  return (hour) => {
    if (hour < now.hour || now.hour < 0) Object.assign(now, { hour: Math.max(0, hour - FULL_TURN), angle: windDice(seed, 0, TURNS.start) * FULL_TURN });
    for (; now.hour < hour; now.hour += 1) now.angle += turnOfHour(seed, now.hour + 1);
    return now.angle;
  };
};

export { createAngles };
