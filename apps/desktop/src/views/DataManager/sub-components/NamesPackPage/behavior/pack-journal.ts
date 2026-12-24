/* @layer renderer-components @kind logic */
import { MENU_FORM } from '@rotp/languages';
import type { NamePack } from '@rotp/languages';
import { keepText } from '@app/language-editor/behavior/kept-text';
import { META_FIELDS, NOTHING_KEPT, PACK_JOURNAL_PREFIX } from '../NamesPackPage.constants';
import type { KeptPack, PackCell } from '../pack-cells.type';
import { cellIdOf } from './cell-id-of';

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

const isPack = (value: unknown, id: string): value is NamePack => (
  isObject(value) && value.id === id && isObject(value.values)
  && Array.isArray(value.languages) && Array.isArray(value.declares)
  && META_FIELDS.every((field) => typeof value[field] === 'string')
);

const isCell = (value: unknown): value is PackCell => (
  isObject(value) && [value.key, value.language, value.text].every((one) => typeof one === 'string')
    && (value.form === undefined || value.form === MENU_FORM)
);

const read = (id: string): KeptPack => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(`${PACK_JOURNAL_PREFIX}${id}`) ?? 'null');
    if (!isObject(parsed)) return NOTHING_KEPT;
    const { pack, drafts } = parsed;
    const cells = isObject(drafts) ? Object.values(drafts).filter(isCell) : [];
    return {
      pack: isPack(pack, id) ? pack : null,
      drafts: Object.fromEntries(cells.map((cell) => [cellIdOf(cell), cell])),
    };
  } catch {
    return NOTHING_KEPT;
  }
};

const write = (id: string, { pack, drafts }: KeptPack): void => {
  const empty = pack === null && Object.keys(drafts).length === 0;
  keepText(`${PACK_JOURNAL_PREFIX}${id}`, empty ? null : JSON.stringify({ pack, drafts }));
};

const packJournal = { read, write };

export { packJournal };
