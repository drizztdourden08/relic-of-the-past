/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_WORLD_ENTRIES: readonly GbaEntry[] = [
  { id: 'moreIceMagic', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 27, isBuilt: true },
  { id: 'icePuzzle', group: 'world', needs: 'nothing', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 28, isBuilt: true },
  { id: 'movedCreatures', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 29, isBuilt: true },
  { id: 'easierDigging', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 30, isBuilt: true },
  { id: 'moreFairies', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 31, isBuilt: true },
  { id: 'graveJump', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 32, isBuilt: true },
  { id: 'desertEnemies', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 33, isBuilt: true },
  { id: 'minesNeedTouch', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 34, isBuilt: true },
  { id: 'treesSpeakFirst', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 35, isBuilt: true },
  { id: 'bombsFloat', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 36, isBuilt: true },
  { id: 'closedBridge', group: 'world', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 37, isBuilt: true },
];

export { GBA_WORLD_ENTRIES };
