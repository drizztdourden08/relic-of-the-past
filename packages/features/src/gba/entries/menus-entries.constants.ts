/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_MENUS_ENTRIES: readonly GbaEntry[] = [
  { id: 'linkRunsInFileSelect', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 54, isBuilt: false },
  { id: 'handheldTitle', group: 'menus', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 55, isBuilt: false },
  { id: 'choiceScreen', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 56, isBuilt: false },
  { id: 'dungeonNames', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 57, isBuilt: false },
  { id: 'itemBoxByHearts', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 58, isBuilt: false },
  { id: 'noLifeWord', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 59, isBuilt: false },
  { id: 'showMaxItemsInYellow', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { shared: 'showMaxItemsInYellow' }, slot: null, isBuilt: true },
  { id: 'tightMenu', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 60, isBuilt: false },
  { id: 'bracketCursor', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 61, isBuilt: false },
  { id: 'bottlesApart', group: 'menus', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 62, isBuilt: false },
  { id: 'fewerButtons', group: 'menus', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 63, isBuilt: true },
];

export { GBA_MENUS_ENTRIES };
