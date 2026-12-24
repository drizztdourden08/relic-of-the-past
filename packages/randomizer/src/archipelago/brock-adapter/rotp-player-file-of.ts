/* @layer shared-game @kind logic */
import { DEATH_LINK_KEY, playerFileOf } from '@drizztdourden08/brock-randomizer/archipelago';
import { ACCESSIBILITY_KEY, accessibilityFromSnapshot } from '../../world/accessibility/accessibility-from-snapshot';
import { deliverableListsOf } from '../../world/fill/deliverable-lists';
import { AP_GAME } from '../ap-game';
import { preRolledOfSnapshot } from '../pre-rolled';
import { onlineValuesOf } from './online-values-of';
import { rotpOptionRows } from './rotp-option-rows';
import type { PlayerFile } from '@drizztdourden08/brock-randomizer/archipelago';
import type { RandomizerOptionsSnapshot } from '../../world/options.type';
import type { PlayerFileInput } from '../player-file/player-file.type';

const preRolledOf = (input: PlayerFileInput, options: RandomizerOptionsSnapshot): Record<string, unknown> | undefined => {
  if (input.seedText === undefined) return undefined;
  const sets = input.deliverable ?? {};
  return { ...preRolledOfSnapshot(input.seedText, options, sets), deliverable: deliverableListsOf(sets) };
};

const rotpPlayerFileOf = (input: PlayerFileInput): PlayerFile => {
  const { deathLink } = input;
  const values = onlineValuesOf(input.options.values);
  const options: RandomizerOptionsSnapshot = {
    ...input.options,
    values: deathLink === undefined ? values : { ...values, [DEATH_LINK_KEY]: deathLink },
  };
  return playerFileOf({
    game: AP_GAME,
    slotName: input.slotName,
    appVersion: input.appVersion,
    schemaRows: rotpOptionRows(),
    values: options.values,
    seedText: input.seedText,
    preRolled: input.preRolled ?? preRolledOf(input, options),
    block: (block) => {
      if (ACCESSIBILITY_KEY in block) block[ACCESSIBILITY_KEY] = accessibilityFromSnapshot(options);
      return block;
    },
  });
};

export { rotpPlayerFileOf };
