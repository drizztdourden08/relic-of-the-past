/* @layer renderer-components @kind logic */
import { closestLetters, nameTextIssue, strangeLetters } from '@rotp/languages';
import type { GlyphReader } from '@rotp/languages';
import type { NameProblem } from './name-drafts.type';

const nameProblemOf = (text: string, reader: GlyphReader | null): NameProblem | null => {
  const issue = nameTextIssue(text, reader);
  if (issue === null) return null;
  const letters = issue === 'missing-glyph' && reader !== null
    ? strangeLetters(closestLetters(text, reader), reader).join(' ')
    : '';
  return { issue, letters, count: [...text].length };
};

export { nameProblemOf };
