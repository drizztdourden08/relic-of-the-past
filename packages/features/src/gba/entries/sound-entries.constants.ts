/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_SOUND_ENTRIES: readonly GbaEntry[] = [
  { id: 'linkVoice', group: 'sound', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 69, isBuilt: false },
  { id: 'poorerSound', group: 'sound', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 70, isBuilt: false },
  { id: 'saveMenuSound', group: 'sound', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 71, isBuilt: false },
  { id: 'pitSound', group: 'sound', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 72, isBuilt: false },
  { id: 'mireWaterSteps', group: 'sound', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 73, isBuilt: false },
  { id: 'harpOnce', group: 'sound', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaSounds' }, slot: 74, isBuilt: false },
];

export { GBA_SOUND_ENTRIES };
