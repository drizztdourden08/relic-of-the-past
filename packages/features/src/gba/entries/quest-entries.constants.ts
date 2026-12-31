/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_QUEST_ENTRIES: readonly GbaEntry[] = [
  { id: 'extraDungeon', group: 'quest', needs: 'cartridge', seeds: 'free', control: { kind: 'switch' }, home: { shared: 'extraDungeon' }, slot: null, isBuilt: true },
  { id: 'lumberjackRiddles', group: 'quest', needs: 'cartridge', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 0, isBuilt: false },
  { id: 'swordTechnique', group: 'quest', needs: 'nothing', seeds: 'seed', control: { kind: 'choice', of: ['off', 'riddles', 'master', 'start'], cartridge: 'riddles' }, home: { in: 'gbaRules' }, slot: 1, isBuilt: false },
  { id: 'palaceHeroesOnly', group: 'quest', needs: 'palace', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 2, isBuilt: false },
  { id: 'longRecord', group: 'quest', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 3, isBuilt: false },
];

export { GBA_QUEST_ENTRIES };
