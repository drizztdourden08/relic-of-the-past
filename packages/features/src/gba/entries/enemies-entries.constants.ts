/* @layer shared-features @kind constants */
import type { GbaEntry } from '../gba.type';

const GBA_ENEMIES_ENTRIES: readonly GbaEntry[] = [
  { id: 'outdoorLikeLikes', group: 'enemies', needs: 'cartridge', seeds: 'free', control: { kind: 'switch' }, home: { in: 'gbaRules' }, slot: 38, isBuilt: false },
  { id: 'whiteHitFlash', group: 'enemies', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 39, isBuilt: false },
  { id: 'flamesInLampOnly', group: 'enemies', needs: 'nothing', seeds: 'none', control: { kind: 'switch' }, home: { in: 'gbaLook' }, slot: 40, isBuilt: false },
  { id: 'mothulaTakesL4AndSpinDamage', group: 'enemies', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { fix: 'mothulaTakesL4AndSpinDamage' }, slot: null, isBuilt: true },
  { id: 'mothulaSpikeTileDamageClassFix', group: 'enemies', needs: 'nothing', seeds: 'free', control: { kind: 'switch' }, home: { fix: 'mothulaSpikeTileDamageClassFix' }, slot: null, isBuilt: true },
];

export { GBA_ENEMIES_ENTRIES };
