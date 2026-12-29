/* @layer bridge-wasm @kind logic */
import { clearDiggingGame } from '../../digging-game';
import { clearFluteDigSpot } from '../../flute-dig-spot';
import { clearItemPower } from '../../item-power';
import { clearMedallionGates } from '../../medallion-gates';
import { armSellerPrices } from '../../seller-prices';
import { armStartItems } from '../../start-items';
import { clearProgressiveTiers } from '../../progressive-tiers';
import { clearRetroBow } from '../../retro-bow';
import { clearRetroShelves } from '../../retro-shelf';
import { setSessionStoryGates } from '../../story-gates';
import { clearTelepathicHints } from '../../telepathic-hints';
import { seedLadders } from '../../together/seed-ladders';

const disarmItemBehavior = (): void => {
  setSessionStoryGates(null);
  seedLadders.disarm();
  clearProgressiveTiers();
  clearFluteDigSpot();
  clearTelepathicHints();
  clearDiggingGame();
  clearMedallionGates();
  armSellerPrices(undefined);
  armStartItems([]);
  clearItemPower();
  clearRetroShelves();
  clearRetroBow();
};

export { disarmItemBehavior };
