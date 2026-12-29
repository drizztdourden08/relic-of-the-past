/* @layer renderer-lib @kind logic */
import { MAX_PARTS } from './play-lobby.constants';
import type { EntryPart } from './play-lobby.type';

const isPart = (value: unknown): value is EntryPart => {
  if (typeof value !== 'object' || value === null) return false;
  const { key, at, count, text } = value as Partial<EntryPart>;
  return typeof key === 'string' && typeof text === 'string' && Number.isInteger(at) && Number.isInteger(count) && Number(count) <= MAX_PARTS;
};

const parsed = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

const createPartReader = () => {
  const open = new Map<string, Map<number, string>>();

  return (from: string, body: unknown): { part: EntryPart | null; entry: unknown } => {
    if (!isPart(body)) return { part: null, entry: undefined };
    const id = `${from}:${body.key}`;
    const texts = (open.get(id) ?? new Map<number, string>()).set(body.at, body.text);
    open.set(id, texts);
    if (texts.size < body.count) return { part: body, entry: undefined };
    open.delete(id);
    return { part: body, entry: parsed([...texts].sort(([one], [other]) => one - other).map(([, text]) => text).join('')) };
  };
};

export { createPartReader };
