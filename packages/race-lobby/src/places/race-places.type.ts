/* @layer packages @kind types */
import type { PlayStateMember, RacerState, ResultRow, StandingRow } from '@drizztdourden08/archipelia-lobby-protocol';

interface RacePlace {
  member: string;
  name: string;
  isHost: boolean;
  isMe: boolean;
  state: RacerState | 'hidden' | 'unfinished';
  place: number | null;
  done: number | null;
  total: number | null;
  timeMs: number | null;
}

interface PlacesInput {
  members: readonly PlayStateMember[];
  rows: readonly StandingRow[];
  results: readonly ResultRow[] | null;
  me: string | null;
}

interface OwnPlace {
  place: number;
  racers: number;
  gap: { name: string; checks: number } | null;
}

export type { OwnPlace, PlacesInput, RacePlace };
