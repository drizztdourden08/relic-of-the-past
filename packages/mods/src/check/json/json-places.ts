/* @layer packages @kind logic */
import { JsonFault } from './json-fault';
import type { JsonCursor, JsonPlaces } from './json-places.type';
import { lineAt } from './line-at';
import { readJsonValue } from './read-json-value';

const jsonPlaces = (text: string): JsonPlaces => {
  const cursor: JsonCursor = { text, at: 0, lines: new Map() };
  try {
    readJsonValue(cursor, '');
    if (text.slice(cursor.at).trim() !== '') throw new JsonFault('after-end', cursor.at);
    return { lines: cursor.lines, fault: null };
  } catch (error) {
    if (!(error instanceof JsonFault)) throw error;
    return { lines: cursor.lines, fault: { reason: error.reason, line: lineAt(text, error.at) } };
  }
};

export { jsonPlaces };
