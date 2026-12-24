/* @layer shared-storage @kind logic */
import { closestLetters, strangeLetters } from '../messages/names';
import type { GlyphReader } from '../messages/names';
import type { NameTextIssue } from './name-text-issue.type';
import { MAX_NAME_LENGTH } from './names-pack.constants';

const nameTextIssue = (text: string, reader: GlyphReader | null): NameTextIssue | null => {
  if (text.trim() === '') return 'empty';
  if ([...text].length > MAX_NAME_LENGTH) return 'too-long';
  if (reader === null) return null;
  return strangeLetters(closestLetters(text, reader), reader).length === 0 ? null : 'missing-glyph';
};

export { nameTextIssue };
