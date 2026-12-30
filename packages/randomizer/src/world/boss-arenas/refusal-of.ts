/* @layer shared-game @kind logic */
import { REFUSED_BOSSES } from './refused-bosses.constants';
import type { BossArena, BossId, RefusalReason } from './boss-arenas.type';

const refusalOf = ({ floor, usual }: BossArena, boss: BossId): RefusalReason | undefined =>
  (boss === usual ? undefined : REFUSED_BOSSES[floor][boss]);

export { refusalOf };
