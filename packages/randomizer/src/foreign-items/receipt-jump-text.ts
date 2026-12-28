/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { isProgressiveCapacityReceiveId, upgradeFamilyOfReceiveId, upgradeJumpOfReceiveId } from '@rotp/game-data';
import { sessionWalletTable } from '../client/session-wallet-table';
import { receiptJumpMessage } from './receipt-jump-message';

const receiptJumpText = (
  receiveId: number, walletTable: readonly number[] = sessionWalletTable(),
): Text | undefined => {
  const family = upgradeFamilyOfReceiveId(receiveId);
  if (family === undefined) return undefined;
  if (isProgressiveCapacityReceiveId(receiveId)) return msg('randomizer-rotp:receipt-jump.next-step', { family });
  const jump = upgradeJumpOfReceiveId(receiveId, walletTable);
  return jump === undefined ? undefined : receiptJumpMessage(family, jump);
};

export { receiptJumpText };
