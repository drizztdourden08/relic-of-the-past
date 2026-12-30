/* @layer bridge-wasm @kind logic */
import type { CyclePoint } from '../../shadow-casting-types';
import { HOURS } from './day-cycle.constants';

const storyHour = (cycle: readonly CyclePoint[], mood: string | undefined): number | null => {
  const turns = cycle.filter((point) => point.mood === mood).map(({ hour }) => (hour / HOURS) * Math.PI * 2);
  if (turns.length === 0) return null;
  const [across, up] = [Math.sin, Math.cos].map((part) => turns.reduce((sum, turn) => sum + part(turn), 0));
  return ((Math.atan2(across ?? 0, up ?? 0) / (Math.PI * 2)) * HOURS + HOURS) % HOURS;
};

export { storyHour };
