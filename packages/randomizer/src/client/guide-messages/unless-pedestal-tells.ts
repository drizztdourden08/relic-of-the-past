/* @layer bridge-wasm @kind logic */
import type { GuideTextKey } from '../../receipt-text/guide-lines';
import type { GuideSays } from './guide-messages.type';
import { PEDESTAL } from './guide-places.constants';
import { TOLD } from './told-items.constants';
import { unlessAt } from './unless-at';

const unlessPedestalTells = (says: GuideTextKey): GuideSays => (placement) =>
  (placement.stats.storyGates.pedestal === 'pendants' ? unlessAt(PEDESTAL, TOLD.swords, says)(placement) : says);

export { unlessPedestalTells };
