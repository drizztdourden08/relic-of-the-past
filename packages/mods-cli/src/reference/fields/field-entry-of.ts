/* @layer packages @kind logic */
import { FIELD_ENTRIES } from './field-entries.constants';
import type { FieldEntry } from './field-row.type';

const fieldEntryOf = (path: string): FieldEntry | undefined => FIELD_ENTRIES.get(path.replace(/\.\d+(?=\.|$)/g, '[]').replace(/^(texts)\[\]$/, '$1').replace(/^(access\[\]\.(?:hooks|hosts))\[\]$/, '$1'));

export { fieldEntryOf };
