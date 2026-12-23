/* @layer renderer-components @kind logic */
import { ALL_SAVE_FIELDS, fieldWidth } from '@rotp/game-core';
import type { SaveField } from '@rotp/game-core';
import { checkName } from '@app/game/record-text';
import { BYTE_BITS, FIELD_PREFIX, WORD_BITS } from '../FlagsTab.constants';
import type { FlagRow, FlagSource } from '../FlagsTab.type';
import { bitOwners } from './bit-owners';
import { lineWords } from './line-words';

const rowOf = (source: FlagSource, field: SaveField): FlagRow => {
  const index = Number(field.id.slice(FIELD_PREFIX[source].length));
  const words = lineWords(source, index, field);
  const owners = [...bitOwners({ source, index }).values()].map(checkName);
  return {
    key: field.id,
    source,
    index,
    field,
    bits: fieldWidth(field) > 1 ? WORD_BITS : BYTE_BITS,
    ...words,
    search: [words.id, words.name, words.place, ...owners].join(' ').toLowerCase(),
  };
};

/** The lines of one list, in save file order: every room word, every overworld byte or every ledger byte. */
const flagRows = (source: FlagSource): FlagRow[] => (
  ALL_SAVE_FIELDS.filter(({ id }) => id.startsWith(FIELD_PREFIX[source])).map((field) => rowOf(source, field))
);

export { flagRows };
