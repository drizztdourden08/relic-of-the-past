/* @layer package @kind logic */
import type { HideMessage } from './hide-note.type';
import { HEAD_BYTES, HIDE_MARK, MESSAGE_CODE, WIRE_VERSION } from './wire.constants';

const packHideMessage = (message: HideMessage): Uint8Array<ArrayBuffer> => {
  const body = message.kind === 'note' ? new TextEncoder().encode(JSON.stringify(message.note)) : message.bytes;
  const bytes = new Uint8Array(HEAD_BYTES + body.length);
  bytes.set([HIDE_MARK, WIRE_VERSION, MESSAGE_CODE[message.kind]]);
  bytes.set(body, HEAD_BYTES);
  return bytes;
};

export { packHideMessage };
