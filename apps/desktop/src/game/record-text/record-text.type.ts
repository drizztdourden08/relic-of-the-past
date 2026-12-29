/* @layer renderer-app @kind types */
import type { LanguageSet, PackNames } from '@rotp/languages';

type RecordKind = 'check' | 'screen' | 'item' | 'place' | 'sprite';

type NamedRecord = { readonly id: string; readonly name: string };

type ActiveNames = ReadonlyMap<string, string>;

type RenamedWords = ReadonlyMap<string, string>;

type OriginalTextOf = (kind: RecordKind, id: string) => string | undefined;

type ActiveNamesInput = {
  locale: string;
  set: LanguageSet | null;
  packs: PackNames[];
  originalOf: OriginalTextOf;
};

type ActiveNamesSource = {
  locale: string;
  language: string | undefined;
  namePacks: readonly string[];
  originalOf: OriginalTextOf;
};

export type {
  ActiveNames, ActiveNamesInput, ActiveNamesSource, NamedRecord, OriginalTextOf, RecordKind, RenamedWords,
};
