/* @layer bridge-wasm @kind logic */
import { clearFluteDigSpot } from '../../flute-dig-spot';
import { clearItemPower } from '../../item-power';
import { clearMazeRace } from '../../maze-field';
import { clearMinigameTables } from '../../minigames';
import { clearMedallionGates } from '../../medallion-gates';
import { armBushes } from '../../bushes';
import { armEnemies } from '../../enemies';
import { armFlying } from '../../flying';
import { armOneHit } from '../../one-hit';
import { armTraps } from '../../traps';
import { armOpenStart } from '../../open-start';
import { armSellerPrices } from '../../seller-prices';
import { armStartItems } from '../../start-items';
import { clearProgressiveTiers } from '../../progressive-tiers';
import { clearRetroBow } from '../../retro-bow';
import { clearRetroShelves } from '../../retro-shelf';
import { setSessionStoryGates } from '../../story-gates';
import { clearTelepathicHints } from '../../telepathic-hints';
import { armUniversalKeys } from '../../universal-keys';
import { seedLadders } from '../../together/seed-ladders';

const disarmItemBehavior = (): void => {
  setSessionStoryGates(null);
  seedLadders.disarm();
  clearProgressiveTiers();
  clearFluteDigSpot();
  clearTelepathicHints();
  clearMinigameTables();
  clearMazeRace();
  clearMedallionGates();
  armSellerPrices(undefined);
  armOpenStart();
  armBushes(undefined);
  armEnemies({});
  armFlying();
  armOneHit();
  armTraps();
  armStartItems({});
  armUniversalKeys();
  clearItemPower();
  clearRetroShelves();
  clearRetroBow();
};

export { disarmItemBehavior };
