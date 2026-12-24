/* @layer renderer-components @kind types */
import type { Token } from '@rotp/languages';

type LineWork = {
  tokens: Token[] | null;
  past: Token[][];
  future: Token[][];
  at: number;
};

type SetWork = Readonly<Record<number, LineWork>>;

type LineWorkState = { sets: Readonly<Record<string, SetWork>> };

type LineChange = {
  work: LineWork;
  start: Token[];
  tokens: Token[];
  now: number;
};

type LineStep = {
  work: LineWork;
  start: Token[];
  by: 'undo' | 'redo';
};

type LineUpdate = {
  setId: string;
  entryId: number;
  change: (work: LineWork) => LineWork;
};

export type { LineChange, LineStep, LineUpdate, LineWork, LineWorkState, SetWork };
