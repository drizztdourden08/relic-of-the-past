/* @layer bridge-wasm @kind logic */
import {
  dungeonItemReceiveIdOfRecord, fourSwordReceiveIdOfName, getItem, prizeReceiveIdOfName, progressiveReceiveIdOfName,
  trapReceiveIdOfRecord, upgradeReceiveIdOfName,
} from '@rotp/game-data';
import { itemKeyName } from '../../world/display-names/item-key-name';
import { RETRO_QUIVER_GRANT_ITEM, RETRO_QUIVER_ITEM } from '../../world/retro/retro-bow.constants';
import { sessionWalletTable } from '../session-wallet-table';
import { flavorBaseName } from './flavor-base-name';
import { itemByName } from './item-by-name';
import { receiveIdOf } from './receive-id-of';

const ownGrantIdOf = (record: ReturnType<typeof itemByName>): number | undefined =>
  dungeonItemReceiveIdOfRecord(record) ?? trapReceiveIdOfRecord(record);

const resolveLocalItemId = (
  standardItemName: string, walletTable: readonly number[] = sessionWalletTable(),
): number | undefined => {
  const crystalOrPrize = prizeReceiveIdOfName(standardItemName);
  if (crystalOrPrize !== undefined) return crystalOrPrize;
  const virtual = progressiveReceiveIdOfName(standardItemName)
    ?? fourSwordReceiveIdOfName(standardItemName)
    ?? upgradeReceiveIdOfName(standardItemName, walletTable);
  if (virtual !== undefined) return virtual;
  if (standardItemName === itemKeyName(RETRO_QUIVER_ITEM)) return receiveIdOf(getItem(RETRO_QUIVER_GRANT_ITEM));
  const record = itemByName(standardItemName);
  const ownGrant = ownGrantIdOf(record);
  if (ownGrant !== undefined) return ownGrant;
  const direct = receiveIdOf(record);
  if (direct !== undefined) return direct;
  const baseName = flavorBaseName(standardItemName);
  if (baseName === undefined) return undefined;
  return receiveIdOf(itemByName(baseName));
};

export { resolveLocalItemId };
