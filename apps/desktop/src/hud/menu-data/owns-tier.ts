/* @layer renderer-hud @kind logic */
import type { GearLadder } from './menu-data.type';
import type { GearRung } from './owns-tier.type';
import { BOOMERANG_BITS } from './shared-entries.constants';

const ownsTier = (kind: GearLadder['kind'], { tier, owned }: GearRung, shared: number): boolean => (
  kind === 'boomerang' && shared !== 0 ? (shared & (BOOMERANG_BITS[tier] ?? 0)) !== 0 : tier <= owned
);

export { ownsTier };
