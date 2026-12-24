/* @layer renderer-components @kind logic */
import { BASE_FORM, MENU_FORM } from '@rotp/languages';
import type { NameEntry, NameValue } from '@rotp/languages';
import type { NameDraft } from './name-drafts.type';
import { withBase } from './with-base';
import { withForm } from './with-form';

const withDraftText = (value: NameValue, draft: NameDraft, entry: NameEntry, baseIsEmpty: boolean): NameValue => {
  const { form, text } = draft;
  const { baseline } = entry;
  if (form === BASE_FORM) return withBase(value, text === '' && baseline ? baseline.base : text, baseline);
  const from = form === MENU_FORM && baseIsEmpty && baseline ? withBase(value, baseline.base, baseline) : value;
  return withForm(from, form, text);
};

export { withDraftText };
