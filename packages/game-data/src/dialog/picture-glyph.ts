/* @layer shared-game @kind logic */
import { FIRST_PRIVATE_SIGN, LAST_PRIVATE_SIGN } from './picture-glyph.constants';

const isNamedPicture = (entry: string): boolean => entry.length > 1 && entry.startsWith('[');

const isPrivateSign = (entry: string): boolean => {
  const code = entry.charCodeAt(0);
  return entry.length === 1 && code >= FIRST_PRIVATE_SIGN && code <= LAST_PRIVATE_SIGN;
};

const isPictureGlyph = (entry: string): boolean => isNamedPicture(entry) || isPrivateSign(entry);

export { isPictureGlyph };
