/* @layer shared-game @kind logic */
import { deliverableListsOf } from '../../world/fill/deliverable-lists';
import { preRolledOfSnapshot } from '../pre-rolled';
import type { RandomizerOptionsSnapshot } from '../../world/options.type';
import type { PlayerFileInput } from '../player-file/player-file.type';

const playerPreRolledOf = (
  { seedText, deliverable: sets = {}, race }: PlayerFileInput, options: RandomizerOptionsSnapshot,
): Record<string, unknown> | undefined => {
  if (seedText === undefined) return undefined;
  return { ...preRolledOfSnapshot(seedText, options, sets), deliverable: deliverableListsOf(sets), ...(race === undefined ? {} : { race }) };
};

export { playerPreRolledOf };
