/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_MENUS_ENTRIES: readonly GbaEntry[] = [
  { id: 'linkRunsInFileSelect', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 54, isBuilt: true },
  { id: 'handheldTitle', group: 'menus', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 55, isBuilt: true },
  { id: 'choiceScreen', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 56, isBuilt: true },
  { id: 'dungeonNames', group: 'menus', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 57, isBuilt: true },
  { id: 'itemBoxByHearts', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 58, isBuilt: true },
  { id: 'noLifeWord', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 59, isBuilt: true },
  { id: 'showMaxItemsInYellow', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { shared: 'showMaxItemsInYellow' }, slot: null, isBuilt: true },
  { id: 'tightMenu', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 60, isBuilt: true },
  { id: 'bracketCursor', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 61, isBuilt: true },
  { id: 'bottlesApart', group: 'menus', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 62, isBuilt: true },
  { id: 'fewerButtons', group: 'menus', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 63, isBuilt: true },
];

export { GBA_MENUS_ENTRIES };
