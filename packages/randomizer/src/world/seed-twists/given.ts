/* @layer shared-game @kind logic */
import type { SeedTwists } from './seed-twists.type';

const given = <K extends keyof SeedTwists>(twist: K, value: SeedTwists[K] | undefined): Pick<SeedTwists, K> | Record<never, never> =>
  (value === undefined ? {} : { [twist]: value });

export { given };
