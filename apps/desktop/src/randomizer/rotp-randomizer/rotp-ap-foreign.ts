/* @layer renderer-app @kind logic */
import { foreignIconIdOfGame, stopScoutedTexts, TAG } from '@rotp/randomizer';
import type { ForeignItem, ForeignItemOf, ForeignOwners, LocationKey, Placement } from '@rotp/randomizer';
import type { ForeignHooks } from './rotp-ap-foreign.type';
import type { ApplyContext } from '@drizztdourden08/brock-randomizer/session';
import { applyForeignIcons } from '@app/game/foreign-icons';
import { streamerModeOn } from '@app/hooks/streamer-mode-on';
import { shownSenderOf } from '@app/game/randomizer-client/receipt-voice';
import { setForeignOwners } from '@app/game/randomizer-client/session-store/set-foreign-owners';

const foreignItemsOf = (placement: Placement, foreign: NonNullable<ApplyContext['foreign']>): Map<LocationKey, ForeignItem> => {
  const items = new Map<LocationKey, ForeignItem>();
  for (const key of Object.keys(placement.locations) as LocationKey[]) {
    const entry = foreign(key);
    if (entry !== undefined) items.set(key, { owner: entry.playerName, item: entry.itemName, game: entry.gameName });
  }
  return items;
};

const ownersOf = (items: ReadonlyMap<LocationKey, ForeignItem>): ForeignOwners => {
  const owners: Partial<Record<LocationKey, string>> = {};
  for (const [key, { owner }] of items) if (owner !== undefined) owners[key] = owner;
  return owners;
};

const shownItem = (entry: ForeignItem | undefined): ForeignItem | undefined =>
  (entry !== undefined && streamerModeOn() ? { ...entry, owner: undefined } : entry);

const rotpApForeignHooks = async (placement: Placement, ctx: ApplyContext): Promise<ForeignHooks> => {
  if (ctx.foreign === undefined) return {};
  const items = foreignItemsOf(placement, ctx.foreign);
  setForeignOwners(ownersOf(items));
  stopScoutedTexts();
  const coreTookPictures = items.size > 0 && await applyForeignIcons(TAG);
  const foreignItemOf: ForeignItemOf = (location) => shownItem(items.get(location));
  const hooks: ForeignHooks = { foreignItemOf, shownPlayerOf: shownSenderOf };
  return coreTookPictures
    ? { ...hooks, foreignIconIdOf: (location: LocationKey) => foreignIconIdOfGame(items.get(location)?.game) }
    : hooks;
};

export { rotpApForeignHooks };
