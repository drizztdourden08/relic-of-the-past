/* @layer shared-game @kind logic */
import type { SeedGba } from './gba.type';
import { gbaPoolItems } from './gba-pool-items';

const gbaPoolDelta = (gba: SeedGba | undefined): number => gbaPoolItems(gba).length - (gba?.riddles?.length ?? 0);

export { gbaPoolDelta };
