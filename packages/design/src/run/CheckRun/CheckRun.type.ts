/* @layer site-kit @kind types */
import type { RunCardFacts, RunFileCheck, RunMark, RunProblem } from '@rotp/run-record';

interface PickedRunFile {
  name: string;
  text: string;
}

interface CheckRunWords {
  intro: string;
  open: string;
  file: (name: string) => string;
  whole: string;
  changed: string;
  notRun: string;
  code: string;
  real: string;
  game: string;
  marks: string;
  noMarks: string;
  markNames: Readonly<Record<RunMark, string>>;
  problems: Readonly<Record<RunProblem, string>>;
  brokenAt: (entry: number) => string;
  race: string;
  raceCode: string;
  raceRules: string;
  rulesKept: string;
  rulesBroken: string;
  build: string;
  forfeited: string;
  compare: string;
  same: string;
  different: string;
  note: string;
}

interface RaceFact {
  label: string;
  value: string;
}

interface CheckRunFactsProps {
  words: CheckRunWords;
  facts: RunCardFacts;
}

interface CheckRunCompareProps {
  words: CheckRunWords;
  code: string;
  typed: string;
  setTyped: (typed: string) => void;
}

interface RunVerdict {
  kind: 'whole' | 'changed' | 'not-run' | 'open';
  text: string;
  problems: string[];
}

interface CheckRunProps {
  words: CheckRunWords;
  onPick: () => Promise<PickedRunFile | null>;
  className?: string;
}

interface CheckRunState {
  file: PickedRunFile | null;
  result: RunFileCheck | null;
  typed: string;
  setTyped: (typed: string) => void;
  pick: () => void;
}

interface CheckRunResultProps {
  words: CheckRunWords;
  name: string;
  result: RunFileCheck;
  typed: string;
  setTyped: (typed: string) => void;
}

export type { CheckRunCompareProps, CheckRunFactsProps, CheckRunProps, CheckRunResultProps, CheckRunState, CheckRunWords, PickedRunFile, RaceFact, RunVerdict };
