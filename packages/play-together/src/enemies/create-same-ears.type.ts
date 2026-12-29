/* @layer shared-together @kind types */
import type { createMoments } from './create-moments';
import type { createRoomClock } from './create-room-clock';
import type { createTimeline } from './create-timeline';
import type { EnemyWaySetup } from './enemies.type';

type Moments = ReturnType<typeof createMoments>;

interface SameEarsSetup extends Pick<EnemyWaySetup, 'core' | 'isFirst' | 'send'> {
  own: Moments;
  partner: Moments;
  timeline: ReturnType<typeof createTimeline>;
  clock: ReturnType<typeof createRoomClock>;
  wait: number;
}

export type { Moments, SameEarsSetup };
