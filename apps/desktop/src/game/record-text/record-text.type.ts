/* @layer renderer-app @kind types */
type RecordKind = 'check' | 'screen' | 'item' | 'place' | 'sprite';

type NamedRecord = { readonly id: string; readonly name: string };

type ActiveNames = ReadonlyMap<string, string>;

type ActiveNamesSource = { locale: string; language: string | undefined; namePacks: readonly string[] };

export type { ActiveNames, ActiveNamesSource, NamedRecord, RecordKind };
