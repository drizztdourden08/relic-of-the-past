/* @layer renderer-app @kind logic */
import { catalogueText } from './catalogue-text';
import { recordText } from './record-text-of';
import type { NamedRecord, RecordKind } from './record-text.type';

const namesOfRecord = (kind: RecordKind, { id, name }: NamedRecord): readonly string[] =>
  [...new Set([recordText(kind, id, name), catalogueText(kind, id) ?? name, name])];

export { namesOfRecord };
