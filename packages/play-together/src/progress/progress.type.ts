/* @layer shared-together @kind types */
type Merge = 'either' | 'highest' | 'steps' | 'change' | 'latest' | 'own';

type ShareGroup = 'items' | 'keys' | 'hearts' | 'purse' | 'doors' | 'story';

interface ProgressRule {
  first: number;
  last: number;
  merge: Merge;
  group: ShareGroup;
  most?: number;
}

interface ShareRules {
  groups: readonly ShareGroup[];
  hasSharedBottles: boolean;
}

interface ShareChoices extends ShareRules {
  progressive: readonly number[];
}

interface SharedPlace {
  at: number;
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

interface ProgressStep {
  kind: 'or' | 'set' | 'add';
  at: number;
  value: number;
}

interface ProgressGame {
  read: () => Uint8Array | null;
  apply: (steps: readonly ProgressStep[]) => boolean;
  doorTwin: (room: number, door: number) => number | null;
}

interface ProgressEars {
  heard: (event: unknown) => void;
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
  onFound?: (by: string, items: readonly number[]) => void;
  resume?: Uint8Array | null;
  onKept?: (block: Uint8Array) => void;
}

interface ProgressRecord {
  add: (event: ProgressEvent) => void;
  merged: (at: number) => number;
  total: (at: number) => number;
  latest: (at: number) => number | null;
  hasStart: () => boolean;
}

interface ProgressTally {
  restart: (block: Uint8Array) => void;
  note: (block: Uint8Array) => void;
  rise: (changes: readonly ProgressChange[]) => void;
  reach: (at: number, value: number) => void;
  last: (at: number) => number | null;
  reached: (at: number) => number;
}

interface EventList {
  isCaughtUp: () => boolean;
  takeHeard: () => boolean;
  lookAgain: () => void;
  record: () => ProgressRecord;
  send: (changes: readonly ProgressChange[]) => void;
}

interface PlaceQuestion {
  at: number;
  value: number;
  record: ProgressRecord;
  tally: ProgressTally;
}

interface NewsQuestion {
  block: Uint8Array;
  record: ProgressRecord;
  tally: ProgressTally;
  causes: readonly number[];
  places: readonly SharedPlace[];
  isFirst: boolean;
}

interface SharedProgress {
  tick: () => void;
  reloaded: () => void;
}

export type {
  EventList, Merge, NewsQuestion, PlaceQuestion, ProgressChange, ProgressEars, ProgressEvent, ProgressGame, ProgressList, ProgressRecord, ProgressRule, ProgressSetup, ProgressStep, ProgressTally,
  ShareChoices, SharedPlace, SharedProgress, ShareGroup, ShareRules,
};
