/* @layer packages @kind logic */
import { ADDS_FIELDS } from './adds-fields.constants';
import type { FieldEntry } from './field-row.type';
import { TOP_FIELDS } from './top-fields.constants';

const FIELDS = new Map(Object.entries({ ...TOP_FIELDS, ...ADDS_FIELDS }));

const fieldEntryOf = (path: string): FieldEntry | undefined => FIELDS.get(path.replace(/\.\d+(?=\.|$)/g, '[]').replace(/^(texts)\[\]$/, '$1').replace(/^(access\[\]\.(?:hooks|hosts))\[\]$/, '$1'));

export { fieldEntryOf };
