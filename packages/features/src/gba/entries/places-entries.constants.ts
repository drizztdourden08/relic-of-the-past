/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_PLACES_ENTRIES: readonly GbaEntry[] = [
  { id: 'beeShop', group: 'places', needs: 'cartridge', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 4, isBuilt: false },
  { id: 'mirrorShieldShop', group: 'places', needs: 'cartridge', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 5, isBuilt: false },
  { id: 'ninthLanding', group: 'places', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 6, isBuilt: false },
  { id: 'mimicCaveEyegores', group: 'places', needs: 'nothing', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 7, isBuilt: false },
  { id: 'sparklingRocks', group: 'places', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 8, isBuilt: false },
  { id: 'brokenBridge', group: 'places', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 9, isBuilt: false },
  { id: 'closedHiddenRoom', group: 'places', needs: 'nothing', seeds: 'seed', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 10, isBuilt: false },
];

export { GBA_PLACES_ENTRIES };
