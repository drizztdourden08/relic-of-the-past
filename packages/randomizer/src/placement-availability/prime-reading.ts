/* @layer shared-game @kind logic */
import { primeActTokens } from './prime-act-tokens';
import { primeHeldBottles } from './prime-held-bottles';
import { primeHeldGifts } from './prime-held-gifts';
import { primeHeldHearts } from './prime-held-hearts';
import type { TrackerInput } from '@drizztdourden08/brock-randomizer/tracker';
import type { CollectionState } from '../world/collection-state';
import type { Placement } from '../world/fill/placement.type';

const primeReading = (state: unknown, input: TrackerInput<Placement>): void => {
  primeActTokens(state, input);
  primeHeldGifts(state as CollectionState, input.held);
  primeHeldBottles(state as CollectionState, input.held);
  primeHeldHearts(state as CollectionState, input.held);
};

export { primeReading };
