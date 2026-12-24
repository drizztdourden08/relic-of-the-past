/* @layer shared-game @kind logic */
import type { NameMatch } from './convert.type';

const outsideSplit = (whole: NameMatch, match: NameMatch): boolean => {
  if (match === whole || match.text.length >= whole.text.length) return true;
  if (match.tokenIndex === whole.tokenIndex) return match.at + match.text.length <= whole.at;
  return match.tokenIndex !== whole.broken?.afterIndex || match.at >= whole.broken.tail.length;
};

export { outsideSplit };
