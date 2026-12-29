/* @layer package @kind logic */
import type { ClueValues, HideNote } from './hide-note.type';
import { isCount, isFields, isText, isTime, oneOf } from './guards';
import type { Fields } from './guards';
import { ASKS, WARMTHS, WORLDS } from './read-note.constants';
import { readTable } from './read-table';

const cluesOf = ({ world, region, indoors, music }: Fields): ClueValues => {
  const known = oneOf(world, WORLDS);
  return {
    ...(known === null ? {} : { world: known }),
    ...(isText(region) ? { region } : {}),
    ...(typeof indoors === 'boolean' ? { indoors } : {}),
    ...(isCount(music) ? { music } : {}),
  };
};

const NOTE_READERS: Readonly<Record<HideNote['kind'], (from: Fields) => HideNote | null>> = {
  hello: ({ name }) => (isText(name) ? { kind: 'hello', name } : null),
  table: ({ table, now }) => {
    const read = readTable(table);
    return read !== null && isTime(now) ? { kind: 'table', table: read, now } : null;
  },
  ask: ({ want, player }) => {
    const known = oneOf(want, ASKS);
    return known === null ? null : { kind: 'ask', want: known, ...(isText(player) ? { player } : {}) };
  },
  clues: ({ round, values }) => (isCount(round) && isFields(values) ? { kind: 'clues', round, values: cluesOf(values) } : null),
  warmth: ({ warmth }) => {
    const known = oneOf(warmth, WARMTHS);
    return known === null ? null : { kind: 'warmth', warmth: known };
  },
  spot: ({ round, screen }) => (isCount(round) && isText(screen) ? { kind: 'spot', round, screen } : null),
};

const isNoteKind = (kind: unknown): kind is HideNote['kind'] => typeof kind === 'string' && Object.hasOwn(NOTE_READERS, kind);

const readNote = (value: unknown): HideNote | null => (
  isFields(value) && isNoteKind(value.kind) ? NOTE_READERS[value.kind](value) : null
);

export { readNote };
