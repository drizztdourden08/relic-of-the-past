/* @layer shared-game @kind logic */
import type { OptionValue } from '../../options.type';

const heldNumber = (raw: OptionValue | undefined, start: number, { min, max }: { min: number; max: number }): number => {
  const value = Number(raw ?? start);
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : start;
};

export { heldNumber };
