/* @layer package @kind types */
import type { Warmth } from '../picture/picture.type';
import type { AskKind, HideTable } from '../table/hide-table.type';

interface HelloNote {
  kind: 'hello';
  name: string;
}

interface TableNote {
  kind: 'table';
  table: HideTable;
  now: number;
}

interface AskNote {
  kind: 'ask';
  want: AskKind;
  player?: string;
}

interface ClueValues {
  world?: 'light' | 'dark';
  region?: string;
  indoors?: boolean;
  music?: number;
}

interface CluesNote {
  kind: 'clues';
  round: number;
  values: ClueValues;
}

interface WarmthNote {
  kind: 'warmth';
  warmth: Warmth;
}

interface SpotNote {
  kind: 'spot';
  round: number;
  screen: string;
}

type HideNote = HelloNote | TableNote | AskNote | CluesNote | WarmthNote | SpotNote;

type HideMessage = { kind: 'note'; note: HideNote } | { kind: 'piece'; bytes: Uint8Array };

export type { AskNote, ClueValues, CluesNote, HideMessage, HideNote, SpotNote, TableNote };
