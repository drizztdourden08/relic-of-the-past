/* @layer shared-features @kind constants */
import { SWORD_TIERS } from '../gba.constants';
import type { GbaEntry } from '../gba.type';

const GBA_ITEMS_ENTRIES: readonly GbaEntry[] = [
  { id: 'breakPotsWithSword', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'tiers', of: SWORD_TIERS, cartridge: ['golden'] }, home: { shared: 'breakPotsWithSword' }, slot: 11, isBuilt: true },
  { id: 'swordCutsSigns', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'tiers', of: SWORD_TIERS, cartridge: ['master', 'tempered', 'golden'] }, home: { in: 'gbaRules' }, slot: 12, isBuilt: true },
  { id: 'collectItemsWithSword', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { shared: 'collectItemsWithSword' }, slot: null, isBuilt: true },
  { id: 'spinCutsUnderLink', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 13, isBuilt: true },
  { id: 'arrowsBreakPots', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 14, isBuilt: true },
  { id: 'fireRodBreaksPots', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'choice', of: ['off', 'golden', 'always'], cartridge: 'golden' }, home: { in: 'gbaRules' }, slot: 15, isBuilt: true },
  { id: 'redBoomerangBreaksPots', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'choice', of: ['off', 'golden', 'always'], cartridge: 'golden' }, home: { in: 'gbaRules' }, slot: 16, isBuilt: true },
  { id: 'powderBreaksPots', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'choice', of: ['off', 'golden', 'always'], cartridge: 'golden' }, home: { in: 'gbaRules' }, slot: 17, isBuilt: true },
  { id: 'fireRodBurnsBushes', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 18, isBuilt: true },
  { id: 'redBoomerangCuts', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 19, isBuilt: true },
  { id: 'boomerangCutsSigns', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'choice', of: ['off', 'red', 'both'], cartridge: 'red' }, home: { in: 'gbaRules' }, slot: 20, isBuilt: true },
  { id: 'hammerCutsBushes', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 21, isBuilt: true },
  { id: 'hammerBreaksRocks', group: 'items', needs: 'nothing', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 22, isBuilt: true },
  { id: 'lampHurts', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 23, isBuilt: true },
  { id: 'newItemFillsMagic', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 24, isBuilt: true },
  { id: 'bowBringsArrows', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 82, isBuilt: true },
  { id: 'shovelAllWays', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 25, isBuilt: true },
  { id: 'buriedTreasure', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 80, isBuilt: true },
  { id: 'shovelFinds', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 81, isBuilt: true },
  { id: 'keepBothItems', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 26, isBuilt: true },
  { id: 'allowDiving', group: 'items', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { shared: 'allowDiving' }, slot: null, isBuilt: true },
];

export { GBA_ITEMS_ENTRIES };
