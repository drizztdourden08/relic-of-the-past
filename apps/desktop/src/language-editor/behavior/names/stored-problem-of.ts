/* @layer renderer-components @kind logic */
import { BASE_FORM, isFoundSpelling } from '@rotp/languages';
import type { GlyphReader, NameEntry } from '@rotp/languages';
import { draftProblemOf } from './draft-problem-of';
import type { NameProblem } from './name-drafts.type';

const storedProblemOf = (entry: NameEntry, reader: GlyphReader | null): NameProblem | null => {
  const [top] = entry.layers;
  if (top?.source.from !== 'set') return null;
  const { key } = entry.declaration;
  const forms = Object.entries(top.value.forms ?? {}).filter(([form]) => !isFoundSpelling(form));
  for (const [form, text] of [[BASE_FORM, top.value.base] as const, ...forms]) {
    const problem = draftProblemOf({ key, form, text }, entry, reader);
    if (problem) return problem;
  }
  return null;
};

export { storedProblemOf };
