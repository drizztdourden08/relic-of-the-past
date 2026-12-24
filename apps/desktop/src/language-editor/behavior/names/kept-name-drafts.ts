/* @layer renderer-components @kind logic */
import { keepText } from '../kept-text';
import { draftIdOf } from './draft-id-of';
import { NAME_DRAFTS_PREFIX, NO_DRAFTS } from './name-drafts.constants';
import type { Drafts, NameDraft } from './name-drafts.type';

const isDraft = (value: unknown): value is NameDraft => {
  if (typeof value !== 'object' || value === null) return false;
  const { key, form, text } = value as Partial<NameDraft>;
  return [key, form, text].every((one) => typeof one === 'string');
};

const read = (setId: string): Drafts => {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(`${NAME_DRAFTS_PREFIX}${setId}`) ?? '[]');
    if (!Array.isArray(parsed)) return NO_DRAFTS;
    return Object.fromEntries(parsed.filter(isDraft).map((draft) => [draftIdOf(draft.key, draft.form), draft]));
  } catch {
    return NO_DRAFTS;
  }
};

const write = (setId: string, drafts: Drafts): void => {
  const all = Object.values(drafts);
  keepText(`${NAME_DRAFTS_PREFIX}${setId}`, all.length === 0 ? null : JSON.stringify(all));
};

const keptNameDrafts = { read, write };

export { keptNameDrafts };
