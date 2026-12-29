/* @layer shared-game @kind logic */
import type { SeedTwists } from './seed-twists.type';

const heldTwists = (twists: { [K in keyof SeedTwists]: SeedTwists[K] | undefined }): SeedTwists =>
  Object.fromEntries(Object.entries(twists).filter(([, twist]) => twist !== undefined));

export { heldTwists };
