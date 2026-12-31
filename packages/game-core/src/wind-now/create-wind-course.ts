/* @layer bridge-wasm @kind logic */
import { strengthOfHour } from './strength-of-hour';
import { turnOfHour } from './turn-of-hour';
import { windDice } from './wind-dice';
import { DEGREES_A_MINUTE, DICE, FULL_TURN, HOUR_MINUTES, STRENGTH_MINUTES } from './wind-now.constants';

const softStep = (value: number): number => {
  const part = Math.min(1, Math.max(0, value));
  return part * part * (3 - 2 * part);
};

const createWindCourse = (): ((seed: number, hours: number) => { strength: number; angle: number }) => {
  const known = { seed: NaN, hour: 0, angle: 0, was: 0, is: 0 };

  const walkTo = (seed: number, hour: number): void => {
    if (known.seed === seed && known.hour === hour) return;
    if (known.seed !== seed || known.hour > hour) Object.assign(known, { seed, hour: 0, angle: windDice(seed, 0, DICE.first) * FULL_TURN });
    while (known.hour < hour) {
      known.hour += 1;
      known.angle += turnOfHour(seed, known.hour);
    }
    known.was = strengthOfHour(seed, hour - 1);
    known.is = strengthOfHour(seed, hour);
  };

  return (seed, hours) => {
    const hour = Math.max(0, Math.floor(hours)), minutes = (hours - hour) * HOUR_MINUTES, turn = hour > 0 ? turnOfHour(seed, hour) : 0;
    walkTo(seed, hour);
    return {
      strength: known.was + (known.is - known.was) * softStep(minutes / STRENGTH_MINUTES),
      angle: known.angle - turn * (1 - softStep(minutes / Math.max(1, Math.abs(turn) / DEGREES_A_MINUTE))),
    };
  };
};

export { createWindCourse };
