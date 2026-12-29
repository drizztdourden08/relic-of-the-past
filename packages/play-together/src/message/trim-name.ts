/* @layer shared-together @kind logic */
import { UNSEEN_LETTERS } from './message.constants';

const trimName = (name: string, limit: number): string => {
  const encoder = new TextEncoder();
  let kept = '';
  let size = 0;
  for (const letter of name.replace(UNSEEN_LETTERS, '').trim()) {
    size += encoder.encode(letter).length;
    if (size > limit) break;
    kept += letter;
  }
  return kept;
};

export { trimName };
