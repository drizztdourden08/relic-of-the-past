/* @layer package @kind types */
interface Finding {
  player: string;
  at: number;
}

type RoundEnd = 'all-found' | 'time' | 'hider-left' | 'no-seekers' | 'stopped';

interface RoundBase {
  number: number;
  hider: string;
}

interface WaitingRound extends RoundBase {
  kind: 'waiting';
}

interface HidingRound extends RoundBase {
  kind: 'hiding';
  seekers: readonly string[];
  since: number;
  until: number | null;
}

interface SeekingRound extends RoundBase {
  kind: 'seeking';
  seekers: readonly string[];
  startCount: number;
  since: number;
  until: number | null;
  found: readonly Finding[];
}

interface OverRound extends RoundBase {
  kind: 'over';
  seekers: readonly string[];
  startCount: number;
  since: number | null;
  endedAt: number;
  end: RoundEnd;
  found: readonly Finding[];
  points: Readonly<Record<string, number>>;
}

type RoundState = WaitingRound | HidingRound | SeekingRound | OverRound;

export type { Finding, HidingRound, OverRound, RoundEnd, RoundState, SeekingRound, WaitingRound };
