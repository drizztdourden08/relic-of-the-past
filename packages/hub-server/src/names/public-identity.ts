/* @layer hub-core @kind logic */
import type { Identity } from '@rotp/hub-contracts';
import { playerName } from './player-name';
import { publicName } from './public-name';

const publicIdentity = (identity: Identity): Identity => {
  const { provider, userId, handle } = identity;
  return { ...identity, handle: provider === 'google' ? playerName(userId) : publicName(userId, handle), email: null };
};

export { publicIdentity };
