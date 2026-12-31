/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_SAVING_ENTRIES: readonly GbaEntry[] = [
  { id: 'startFromSavedPlace', group: 'saving', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 75, isBuilt: false },
  { id: 'saveWhilePlaying', group: 'saving', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 76, isBuilt: false },
  { id: 'quitIsFree', group: 'saving', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 77, isBuilt: false },
  { id: 'newGameOffer', group: 'saving', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 78, isBuilt: false },
  { id: 'sleepButtons', group: 'saving', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 79, isBuilt: false },
];

export { GBA_SAVING_ENTRIES };
