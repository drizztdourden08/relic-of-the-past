/* @layer shared-together @kind types */
type Merge = 'either' | 'highest' | 'change' | 'own';

interface ProgressRule {
  first: number;
  last: number;
  merge: Merge;
}

interface ProgressChange {
  at: number;
  value: number;
  causes: readonly number[];
}

interface ProgressEvent {
  by: string;
  number: number;
  changes: readonly ProgressChange[];
}

interface ShareChoices {
  isProgressive: boolean;
}

interface ProgressStep {
  kind: 'or' | 'set' | 'add' | 'hearts' | 'bottle';
  at: number;
  value: number;
}

interface ProgressGame {
  read: () => Uint8Array | null;
  apply: (steps: readonly ProgressStep[]) => boolean;
  doorTwin: (room: number, door: number) => number | null;
}

interface ProgressEars {
  heard: (event: ProgressEvent) => void;
  caughtUp: () => void;
}

interface ProgressList {
  append: (event: ProgressEvent) => void;
  listen: (ears: ProgressEars) => void;
}

interface ProgressSetup {
  me: string;
  game: ProgressGame;
  list: ProgressList;
  choices: ShareChoices;
}

interface ProgressRecord {
  add: (event: ProgressEvent) => void;
  merged: (at: number) => number;
  total: (at: number) => number;
  hasStart: () => boolean;
}

interface NewsQuestion {
  block: Uint8Array;
  record: ProgressRecord;
  counted: ReadonlyMap<number, number>;
  causes: readonly number[];
  choices: ShareChoices;
}

interface SharedProgress {
  tick: () => void;
  reloaded: () => void;
}

export type {
  Merge, NewsQuestion, ProgressChange, ProgressEars, ProgressEvent, ProgressGame, ProgressList, ProgressRecord, ProgressRule, ProgressSetup, ProgressStep, ShareChoices, SharedProgress,
};
