/* @layer package @kind logic */
import { isFields } from './guards';
import type { HideNote } from './hide-note.type';
import { NOTE_READERS } from './note-readers.constants';

const isNoteKind = (kind: unknown): kind is HideNote['kind'] => typeof kind === 'string' && Object.hasOwn(NOTE_READERS, kind);

const readNote = (value: unknown): HideNote | null => (
  isFields(value) && isNoteKind(value.kind) ? NOTE_READERS[value.kind](value) : null
);

export { readNote };
