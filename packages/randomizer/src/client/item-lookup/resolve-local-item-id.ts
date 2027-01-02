/* @layer bridge-wasm @kind logic */
import {
  dungeonItemReceiveIdOfRecord, fourSwordReceiveIdOfName, getItem, prizeReceiveIdOfName, progressiveReceiveIdOfName,
  swordTechniqueReceiveIdOf, trapReceiveIdOfRecord, triforcePieceReceiveIdOfName, upgradeReceiveIdOfName,
} from '@rotp/game-data';
import { itemKeyName } from '../../world/display-names/item-key-name';
import { RETRO_QUIVER_GRANT_ITEM, RETRO_QUIVER_ITEM } from '../../world/retro/retro-bow.constants';
import { sessionWalletTable } from '../session-wallet-table';
import { flavorBaseName } from './flavor-base-name';
import { itemByName } from './item-by-name';
import { receiveIdOf } from './receive-id-of';

const ownGrantIdOf = (name: string, walletTable: readonly number[]): number | undefined =>
  prizeReceiveIdOfName(name)
    ?? progressiveReceiveIdOfName(name)
    ?? fourSwordReceiveIdOfName(name)
    ?? triforcePieceReceiveIdOfName(name)
    ?? swordTechniqueReceiveIdOf(name)
    ?? upgradeReceiveIdOfName(name, walletTable);

const resolveLocalItemId = (
  standardItemName: string, walletTable: readonly number[] = sessionWalletTable(),
): number | undefined => {
  const ownGrant = ownGrantIdOf(standardItemName, walletTable);
  if (ownGrant !== undefined) return ownGrant;
  if (standardItemName === itemKeyName(RETRO_QUIVER_ITEM)) return receiveIdOf(getItem(RETRO_QUIVER_GRANT_ITEM));
  const record = itemByName(standardItemName);
  const targeted = dungeonItemReceiveIdOfRecord(record) ?? trapReceiveIdOfRecord(record);
  if (targeted !== undefined) return targeted;
  const direct = receiveIdOf(record);
  if (direct !== undefined) return direct;
  const baseName = flavorBaseName(standardItemName);
  if (baseName === undefined) return undefined;
  return receiveIdOf(itemByName(baseName));
};

export { resolveLocalItemId };
