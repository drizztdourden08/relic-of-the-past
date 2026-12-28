/* @layer renderer-app @kind logic */
import { notedNameOf } from './noted-name-of';
import { recordKey } from './record-key';
import { RECORD_CATALOGS } from './record-text.constants';
import type { ActiveNames, OriginalTextOf, RenamedWords } from './record-text.type';

const ITEM_IDS: readonly string[] = Object.keys(RECORD_CATALOGS.item.table).map((slot) => slot.replace(/\.name$/, ''));

const withNotedNames = (names: ActiveNames, words: RenamedWords, originalOf: OriginalTextOf): ActiveNames => {
  const all = new Map(names);
  for (const id of ITEM_IDS) {
    const text = originalOf('item', id);
    if (text === undefined || text === '') continue;
    const { head, opening, note, closing } = notedNameOf(text);
    const direct = names.get(recordKey('item', id));
    const newHead = direct ?? words.get(head.toLowerCase());
    const newNote = words.get(note.toLowerCase());
    if (newHead === undefined && newNote === undefined) continue;
    all.set(recordKey('item', id), `${newHead ?? head}${opening}${newNote ?? note}${closing}`);
  }
  return all;
};

export { withNotedNames };
