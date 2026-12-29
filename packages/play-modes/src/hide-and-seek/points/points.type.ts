/* @layer package @kind types */
import type { HideRules } from '../rules/hide-rules.type';
import type { Finding, OverRound } from '../round/round-state.type';

interface PlayedRound extends OverRound {
  since: number;
}

interface FinderView {
  round: PlayedRound;
  rules: HideRules;
  finding: Finding;
  place: number;
}

type FinderScore = (view: FinderView) => number;

type HiderScore = (round: PlayedRound) => number;

interface Standing {
  player: string;
  points: number;
  place: number;
  isHere: boolean;
}

export type { FinderScore, FinderView, HiderScore, PlayedRound, Standing };
