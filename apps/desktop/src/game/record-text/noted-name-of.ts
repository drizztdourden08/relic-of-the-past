/* @layer renderer-app @kind logic */
import { BRACKET_NOTE, NUMBER_NOTE } from './noted-name.constants';
import type { NotedName } from './noted-name.type';

const notedNameOf = (text: string): NotedName => {
  const [, head = text, opening = '', note = '', closing = ''] = BRACKET_NOTE.exec(text) ?? NUMBER_NOTE.exec(text) ?? [];
  return { head: head.trimEnd(), opening, note, closing };
};

export { notedNameOf };
