/* @layer renderer-app @kind logic */
import { activeNameFor } from './active-name-for';
import { catalogueText } from './catalogue-text';
import type { RecordKind } from './record-text.type';

const recordText = (kind: RecordKind, id: string, fallback: string): string =>
  activeNameFor(kind, id) ?? catalogueText(kind, id) ?? fallback;

export { recordText };
