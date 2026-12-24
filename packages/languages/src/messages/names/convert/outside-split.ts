/* @layer shared-game @kind logic */
import type { NameMatch } from './convert.type';
import type { NameSplit } from './scan-break.type';

const outsideSplit = ({ match: whole, tailLength }: NameSplit, match: NameMatch): boolean => {
  if (match === whole || match.text.length >= whole.text.length) return true;
  if (match.tokenIndex === whole.tokenIndex) return match.at + match.text.length <= whole.at;
  return match.tokenIndex !== whole.tokenIndex + 2 || match.at >= tailLength;
};

export { outsideSplit };
