/* @layer packages @kind types */
import type { PlayStateMember, RacerState, StandingRow } from '@drizztdourden08/archipelia-lobby-protocol';

interface RacePlace {
  member: string;
  name: string;
  isHost: boolean;
  isMe: boolean;
  state: RacerState | 'hidden';
  place: number | null;
  done: number | null;
  total: number | null;
  timeMs: number | null;
}

interface PlacesInput {
  members: readonly PlayStateMember[];
  rows: readonly StandingRow[];
  me: string | null;
}

export type { PlacesInput, RacePlace };
