/* @layer shared-game @kind logic */
import type { SeedGba } from './gba.type';

const gbaNeedsCartridge = (gba: SeedGba | undefined): boolean => gba?.riddles !== undefined || gba?.beeShop === true;

export { gbaNeedsCartridge };
