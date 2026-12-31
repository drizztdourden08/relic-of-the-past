/* @layer packages @kind constants */
import type { FindingProblem } from '@rotp/mods';
import type { Said } from './said.type';

type JsonReason = Extract<FindingProblem, { kind: 'json-syntax' }>['reason'];

const JSON_SAID: Readonly<Record<JsonReason, Said>> = {
  comma: { wrong: 'A comma or a closing bracket is missing at the end of this line.', write: '"," before the next entry, or the "}" or "]" that closes the list.' },
  'comma-too-many': { wrong: 'There is a comma after the last entry.', write: 'the last entry without a comma after it.' },
  colon: { wrong: 'A ":" is missing between the name and its value.', write: '"name": value' },
  name: { wrong: 'Here belongs a name in "quotes".', write: '"name": value. Names need double quotes, and comments are not allowed.' },
  value: { wrong: 'Here belongs a value.', write: 'a text in "double quotes", a number, true, false, null, a list or an object.' },
  'after-end': { wrong: 'There is something after the end of the file.', write: 'one single object and nothing behind it.' },
};

export { JSON_SAID };
