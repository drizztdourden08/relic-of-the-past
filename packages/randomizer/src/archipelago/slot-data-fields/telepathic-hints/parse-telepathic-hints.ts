/* @layer shared-game @kind logic */
import { hintOfEntry } from './hint-of-entry';
import type { TelepathicHint } from '../../../world/telepathic-hints';

const parseTelepathicHints = (raw: unknown): readonly TelepathicHint[] | undefined => {
  if (!Array.isArray(raw)) return undefined;
  const byMessage = new Map<number, TelepathicHint>();
  for (const entry of raw as readonly unknown[]) {
    const hint = hintOfEntry(entry);
    if (hint !== undefined && !byMessage.has(hint.messageId)) byMessage.set(hint.messageId, hint);
  }
  return byMessage.size > 0 ? [...byMessage.values()] : undefined;
};

export { parseTelepathicHints };
