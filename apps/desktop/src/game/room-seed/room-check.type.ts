/* @layer renderer-app @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { KeptGreeting } from './room-seed.type';

interface RoomCheck {
  why: Text | null;
  kept: KeptGreeting | null;
}

export type { RoomCheck };
