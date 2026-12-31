/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_PICTURE_ENTRIES: readonly GbaEntry[] = [
  { id: 'handheldView', group: 'picture', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 41, isBuilt: false },
  { id: 'lighterColors', group: 'picture', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 42, isBuilt: false },
  { id: 'handheldItemColors', group: 'picture', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 43, isBuilt: false },
  { id: 'plainHands', group: 'picture', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 44, isBuilt: true },
  { id: 'bunnyKeepsMail', group: 'picture', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 45, isBuilt: true },
  { id: 'bigBombPulses', group: 'picture', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 46, isBuilt: true },
  { id: 'fountainItemsBob', group: 'picture', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 47, isBuilt: true },
  { id: 'noBombDust', group: 'picture', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 48, isBuilt: true },
  { id: 'lampConeStays', group: 'picture', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 49, isBuilt: true },
  { id: 'spearsInOpening', group: 'picture', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 50, isBuilt: true },
  { id: 'newWitchHelper', group: 'picture', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 51, isBuilt: false },
  { id: 'easternFloor', group: 'picture', needs: 'cartridge', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 52, isBuilt: false },
  { id: 'towerStairsWalk', group: 'picture', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 53, isBuilt: true },
];

export { GBA_PICTURE_ENTRIES };
