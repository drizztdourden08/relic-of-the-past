/* @layer bridge-wasm @kind logic */
import { priceNow } from '@rotp/randomizer';
import type { Teller, TellerOffer } from '@rotp/randomizer';
import { findWays } from './find-ways';
import { pickedSpots } from './picked-spots';
import { tellerMemory } from './teller-memory';
import { tellerSpots } from './teller-spots';
import type { PickedSpots, TellerEntry, TellerRound } from './tellers.type';

const entryOf = ({ help, minor, major, stock }: TellerOffer, { told, way }: PickedSpots): TellerEntry[] => {
  const sold = tellerMemory.sold(help);
  const spot = help === 'way' ? way : told;
  if (stock !== null && sold >= stock) return [];
  if (help === 'reading') return [{ help, price: minor, amount: priceNow(minor, sold), spot: null }];
  if (spot === null) return [];
  const price = spot.isMajor ? major : minor;
  return [{ help, price, amount: priceNow(price, sold), spot }];
};

const entriesOf = async (round: TellerRound, { offers }: Teller): Promise<readonly TellerEntry[]> => {
  const known = tellerMemory.known();
  const spots = tellerSpots(round).filter(({ check }) => !known.has(check));
  const picked = pickedSpots(round.plan.choice, spots, await findWays(round, spots));
  return offers.flatMap((offer) => entryOf(offer, picked));
};

export { entriesOf };
