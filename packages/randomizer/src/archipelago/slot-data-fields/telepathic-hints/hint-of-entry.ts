/* @layer shared-game @kind logic */
import { HINT_MESSAGE_IDS, HINT_SIGN_MESSAGE_ID } from '../../../world/telepathic-hints';
import { isRecord } from '../is-record';
import { HINT_ENTRY_READERS } from './hint-entry-readers.constants';
import type { TelepathicHint } from '../../../world/telepathic-hints';

const holdsKind = (messageId: number, kind: string): boolean =>
  (kind === 'sign' ? messageId === HINT_SIGN_MESSAGE_ID : HINT_MESSAGE_IDS.includes(messageId));

const hintOfEntry = (raw: unknown): TelepathicHint | undefined => {
  if (!isRecord(raw)) return undefined;
  const { message_id: messageId, kind } = raw;
  if (typeof messageId !== 'number' || typeof kind !== 'string' || !holdsKind(messageId, kind)) return undefined;
  const content = HINT_ENTRY_READERS[kind]?.(raw);
  return content === undefined ? undefined : { ...content, messageId };
};

export { hintOfEntry };
