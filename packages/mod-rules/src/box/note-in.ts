/* @layer packages @kind logic */
import { RuleError } from '../engine/rule-error';
import { MOST_NOTE_BYTES } from './box-limits.constants';

const noteIn = (text: string): string => {
  if (new TextEncoder().encode(text).length > MOST_NOTE_BYTES) throw new RuleError(`The memory of the rules is larger than ${MOST_NOTE_BYTES} bytes.`);
  return text;
};

export { noteIn };
