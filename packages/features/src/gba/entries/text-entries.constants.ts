/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_TEXT_ENTRIES: readonly GbaEntry[] = [
  { id: 'secondCartridgeText', group: 'text', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 64, isBuilt: false },
  { id: 'pageTexts', group: 'text', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 65, isBuilt: false },
  { id: 'fasterEnding', group: 'text', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 66, isBuilt: false },
  { id: 'livesUsedWord', group: 'text', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 67, isBuilt: false },
  { id: 'storyAtStart', group: 'text', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 68, isBuilt: false },
  { id: 'skipIntroOnKeypress', group: 'text', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { shared: 'skipIntroOnKeypress' }, slot: null, isBuilt: true },
];

export { GBA_TEXT_ENTRIES };
