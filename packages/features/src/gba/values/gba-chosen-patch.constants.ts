/* @layer shared-features @kind constants */
import type { GbaCompanion } from '../gba.type';

const GBA_COMPANIONS: readonly GbaCompanion[] = [
  { id: 'lumberjackRiddles', value: true, brings: 'swordTechnique', as: 'riddles' },
  { id: 'swordTechnique', value: 'riddles', brings: 'lumberjackRiddles', as: true },
];

export { GBA_COMPANIONS };
