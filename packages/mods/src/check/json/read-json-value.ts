/* @layer packages @kind logic */
import { JsonFault } from './json-fault';
import { PLAIN_RE, SPACE_RE, STRING_RE } from './json-places.constants';
import type { JsonCursor } from './json-places.type';
import { lineAt } from './line-at';

const take = (cursor: JsonCursor, pattern: RegExp): string | null => {
  pattern.lastIndex = cursor.at;
  const [found] = pattern.exec(cursor.text) ?? [null];
  if (found !== null) cursor.at += found.length;
  return found;
};

const isNext = (cursor: JsonCursor, sign: string): boolean => {
  take(cursor, SPACE_RE);
  if (cursor.text[cursor.at] !== sign) return false;
  cursor.at += 1;
  return true;
};

const under = (path: string, name: string): string => (path === '' ? name : `${path}.${name}`);

const readMany = (cursor: JsonCursor, end: string, readOne: (index: number) => void): void => {
  if (isNext(cursor, end)) return;
  for (let index = 0; ; index += 1) {
    take(cursor, SPACE_RE);
    if (cursor.text[cursor.at] === end) throw new JsonFault('comma-too-many', cursor.at);
    readOne(index);
    const after = cursor.at;
    if (isNext(cursor, end)) return;
    if (!isNext(cursor, ',')) throw new JsonFault('comma', after);
  }
};

const readNamed = (cursor: JsonCursor, path: string): void => {
  const start = cursor.at;
  const name = take(cursor, STRING_RE);
  if (name === null) throw new JsonFault('name', start);
  if (!isNext(cursor, ':')) throw new JsonFault('colon', cursor.at);
  const inner = under(path, JSON.parse(name) as string);
  readJsonValue(cursor, inner);
  cursor.lines.set(inner, lineAt(cursor.text, start));
};

const readJsonValue = (cursor: JsonCursor, path: string): void => {
  take(cursor, SPACE_RE);
  cursor.lines.set(path, lineAt(cursor.text, cursor.at));
  if (isNext(cursor, '{')) readMany(cursor, '}', () => { readNamed(cursor, path); });
  else if (isNext(cursor, '[')) readMany(cursor, ']', (index) => { readJsonValue(cursor, under(path, String(index))); });
  else if (take(cursor, STRING_RE) === null && take(cursor, PLAIN_RE) === null) throw new JsonFault('value', cursor.at);
};

export { readJsonValue };
