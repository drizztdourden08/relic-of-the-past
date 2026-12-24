/* @layer renderer-components @kind logic */
import { BASE_FORM } from '@rotp/languages';
import type { GlyphReader, NameEntry } from '@rotp/languages';
import { formReaderOf } from './form-reader-of';
import type { NameDraft, NameProblem } from './name-drafts.type';
import { nameProblemOf } from './name-problem-of';

const draftProblemOf = (
  { form, text }: NameDraft, entry: NameEntry | null, reader: GlyphReader | null,
): NameProblem | null => {
  const { baseline = null } = entry ?? {};
  if (form === BASE_FORM) return text === baseline?.base ? null : nameProblemOf(text, reader);
  if (text === '' || text === baseline?.forms?.[form]) return null;
  return nameProblemOf(text, formReaderOf(form, reader));
};

export { draftProblemOf };
