/* @layer shared-features @kind constants */
import { SWORD_TIERS } from '../gba.constants';
import type { GbaEntry } from '../gba.type';

const GBA_ITEMS_ENTRIES: readonly GbaEntry[] = [
  { id: 'breakPotsWithSword', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'tiers', of: SWORD_TIERS, cartridge: ['golden'] }, home: { shared: 'breakPotsWithSword' }, slot: 11, isBuilt: true },
  { id: 'swordCutsSigns', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'tiers', of: SWORD_TIERS, cartridge: ['master', 'tempered', 'golden'] }, home: { in: 'gbaRules' }, slot: 12, isBuilt: false },
  { id: 'collectItemsWithSword', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { shared: 'collectItemsWithSword' }, slot: null, isBuilt: true },
  { id: 'spinCutsUnderLink', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 13, isBuilt: false },
  { id: 'arrowsBreakPots', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 14, isBuilt: true },
  { id: 'fireRodBreaksPots', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'choice', of: ['off', 'golden', 'always'], cartridge: 'golden' }, home: { in: 'gbaRules' }, slot: 15, isBuilt: true },
  { id: 'redBoomerangBreaksPots', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'choice', of: ['off', 'golden', 'always'], cartridge: 'golden' }, home: { in: 'gbaRules' }, slot: 16, isBuilt: true },
  { id: 'powderBreaksPots', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 17, isBuilt: false },
  { id: 'fireRodBurnsBushes', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 18, isBuilt: false },
  { id: 'redBoomerangCuts', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 19, isBuilt: false },
  { id: 'boomerangCutsSigns', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 20, isBuilt: false },
  { id: 'hammerCutsBushes', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 21, isBuilt: false },
  { id: 'hammerBreaksRocks', group: 'items', needs: 'nothing', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 22, isBuilt: false },
  { id: 'lampHurts', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 23, isBuilt: false },
  { id: 'newItemFillsMagic', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 24, isBuilt: false },
  { id: 'shovelAllWays', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 25, isBuilt: false },
  { id: 'keepBothItems', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 26, isBuilt: false },
  { id: 'allowDiving', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { shared: 'allowDiving' }, slot: null, isBuilt: true },
];

export { GBA_ITEMS_ENTRIES };
