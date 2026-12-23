/* @layer shared-game @kind logic */
import { glyphKind } from './glyph-kind';
import { isWordGlyph } from './is-word-glyph';

const joinsWord = (neighbour: string | undefined, own: string | undefined): boolean => {
  if (!isWordGlyph(neighbour)) return false;
  const kind = glyphKind(neighbour);
  return kind === glyphKind(own) && kind !== 'hiragana';
};

export { joinsWord };
