/* @layer renderer-app @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { KeptGreeting } from './room-seed.type';

interface RoomCheck {
  /** Why the game may not start, or null. */
  why: Text | null;
  /** The greeting to play on when the room is silent. */
  kept: KeptGreeting | null;
}

export type { RoomCheck };
