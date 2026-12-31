/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_TEXT_ENTRIES: readonly GbaEntry[] = [
  { id: 'secondCartridgeText', group: 'text', needs: 'cartridge', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 64, isBuilt: true },
  { id: 'pageTexts', group: 'text', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 65, isBuilt: true },
  { id: 'fasterEnding', group: 'text', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 66, isBuilt: true },
  { id: 'livesUsedWord', group: 'text', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 67, isBuilt: true },
  { id: 'storyAtStart', group: 'text', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 68, isBuilt: true },
  { id: 'skipIntroOnKeypress', group: 'text', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { shared: 'skipIntroOnKeypress' }, slot: null, isBuilt: true },
];

export { GBA_TEXT_ENTRIES };
