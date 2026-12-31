/* @layer shared-game @kind logic */
import { ITEM } from '../item-ids';
import type { ItemKey } from '../item-ids';
import type { SeedGba } from './gba.type';

const gbaPoolItems = (gba: SeedGba | undefined): readonly ItemKey[] => (gba?.technique === 'pool' ? [ITEM.swordTechnique] : []);

export { gbaPoolItems };
