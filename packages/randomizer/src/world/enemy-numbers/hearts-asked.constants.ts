/* @layer shared-game @kind constants */
import type { EnemyGroupId, UsualHit } from './enemy-numbers.type';

const USUAL_HIT: Readonly<Record<EnemyGroupId, UsualHit>> = {
  small: { hearts: 0.5, survived: 3 },
  soldiers: { hearts: 1, survived: 2 },
  large: { hearts: 3, survived: 1 },
  bosses: { hearts: 3, survived: 1 },
};

const ROOM_SHARE = 0.6;

export { ROOM_SHARE, USUAL_HIT };
