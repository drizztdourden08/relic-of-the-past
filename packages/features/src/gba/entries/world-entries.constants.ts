/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_WORLD_ENTRIES: readonly GbaEntry[] = [
  { id: 'moreIceMagic', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 27, isBuilt: false },
  { id: 'icePuzzle', group: 'world', needs: 'nothing', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 28, isBuilt: false },
  { id: 'movedCreatures', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 29, isBuilt: false },
  { id: 'easierDigging', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 30, isBuilt: false },
  { id: 'moreFairies', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 31, isBuilt: false },
  { id: 'graveJump', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 32, isBuilt: false },
  { id: 'desertEnemies', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 33, isBuilt: false },
  { id: 'minesNeedTouch', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 34, isBuilt: false },
  { id: 'treesSpeakFirst', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 35, isBuilt: false },
  { id: 'bombsFloat', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 36, isBuilt: false },
  { id: 'closedBridge', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 37, isBuilt: false },
];

export { GBA_WORLD_ENTRIES };
