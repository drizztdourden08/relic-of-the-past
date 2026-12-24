/* @layer renderer-components @kind logic */
import { BASE_FORM } from '@rotp/languages';
import type { GlyphReader, NameEntry } from '@rotp/languages';
import { formReaderOf } from './form-reader-of';
import { hasOwnMenuName } from './has-own-menu-name';
import type { NameDraft, NameProblem } from './name-drafts.type';
import { nameProblemOf } from './name-problem-of';

const isOriginalText = ({ form, text }: NameDraft, entry: NameEntry | null): boolean => {
  const baseline = entry?.baseline;
  if (form === BASE_FORM) return text === baseline?.base || (text === '' && hasOwnMenuName(entry));
  return text === '' || text === baseline?.forms?.[form];
};

const draftProblemOf = (draft: NameDraft, entry: NameEntry | null, reader: GlyphReader | null): NameProblem | null => {
  if (isOriginalText(draft, entry)) return null;
  const { form, text } = draft;
  return nameProblemOf(text, form === BASE_FORM ? reader : formReaderOf(form, reader));
};

export { draftProblemOf };
