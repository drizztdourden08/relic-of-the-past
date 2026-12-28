/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { CapacityFamilyId } from '@rotp/game-data';
import { WALLET_STEP_RUPEES } from './receipt-jump-message.constants';

const receiptJumpMessage = (family: CapacityFamilyId, jump: number): Message => {
  if (family === 'wallet') return msg('randomizer-rotp:receipt-jump.rupees', { count: jump * WALLET_STEP_RUPEES });
  if (family === 'meter') return msg('randomizer-rotp:receipt-jump.levels', { count: jump });
  return msg('randomizer-rotp:receipt-jump.tiers', { family, count: jump });
};

export { receiptJumpMessage };
