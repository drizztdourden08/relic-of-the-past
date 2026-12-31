/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_SOUND_ENTRIES: readonly GbaEntry[] = [
  { id: 'linkVoice', group: 'sound', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 69, isBuilt: true },
  { id: 'poorerSound', group: 'sound', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 70, isBuilt: true },
  { id: 'saveMenuSound', group: 'sound', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 71, isBuilt: true },
  { id: 'pitSound', group: 'sound', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 72, isBuilt: true },
  { id: 'mireWaterSteps', group: 'sound', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 73, isBuilt: true },
  { id: 'harpOnce', group: 'sound', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 74, isBuilt: true },
];

export { GBA_SOUND_ENTRIES };
