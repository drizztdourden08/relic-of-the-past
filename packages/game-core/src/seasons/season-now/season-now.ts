/* @layer bridge-wasm @kind state */
import { SUMMER } from './season-now.constants';
import type { SeasonNow, ShownSeason } from './season-now.type';

const createSeasonNow = (): SeasonNow => {
  const now: ShownSeason = { ...SUMMER };
  return { tell: (part) => { Object.assign(now, part); }, get: () => now };
};

const seasonNow = createSeasonNow();

export { seasonNow };
