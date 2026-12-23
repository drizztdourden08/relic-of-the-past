/* @layer renderer-components @kind types */
import type { Block, EntryIssue } from '@rotp/languages';
import type { DialogueTrigger } from '@rotp/game-data';
import type { EntryViewMode } from '../../behavior/language-behavior.type';

type FactKey = 'who' | 'where' | 'also' | 'trigger' | 'source' | 'blocks' | 'lines' | 'variables' | 'contains';

type SpeakerKind = 'follower' | 'place' | 'room' | 'cursor-frame' | 'engine';

type NativeKind = 'type' | 'pickup' | 'companion' | 'area' | 'room' | 'code';

type NativeCode = { kind: NativeKind; code: string };

type OptionOutcome = { option: number; entry: number; when: string };

type FitWords = {
  fits: string;
  tight: string;
  over: (row: number, px: number) => string;
  widest: (px: number, of: number, row: number) => string;
};

type FactWords = {
  labels: Record<FactKey, string>;
  none: string;
  noSource: string;
  noRecord: string;
  blockEnds: Record<Block['ends'], string>;
  speakers: Record<SpeakerKind, string>;
  native: (native: NativeCode) => string;
  playerName: string;
  digits: (count: number) => string;
  names: (names: string[]) => string;
  waits: (count: number) => string;
  pauses: (count: number) => string;
};

type EntryWords = {
  unknownSource: string;
  unsaved: string;
  noWords: string;
  close: (idLabel: string) => string;
  modes: Record<EntryViewMode, string>;
  triggers: Record<DialogueTrigger, string>;
  size: (blocks: number, lines: number) => string;
  options: (count: number) => string;
  option: (outcome: OptionOutcome) => string;
  fit: FitWords;
  shortIssue: (issue: EntryIssue) => string;
  issue: (issue: EntryIssue) => string;
  facts: FactWords;
};

export type { EntryWords, FactKey, FactWords, FitWords, NativeCode, NativeKind, OptionOutcome, SpeakerKind };
