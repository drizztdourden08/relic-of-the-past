/* @layer package @kind logic */
import type { HideMessage } from './hide-note.type';
import { isHideMessage } from './is-hide-message';
import { readNote } from './read-note';
import { HEAD_BYTES, MAX_NOTE_BYTES, MESSAGE_CODE } from './wire.constants';

const jsonOf = (body: Uint8Array): unknown => {
  try {
    return JSON.parse(new TextDecoder().decode(body));
  } catch {
    return null;
  }
};

const unpackHideMessage = (bytes: Uint8Array): HideMessage | null => {
  if (!isHideMessage(bytes)) return null;
  const body = bytes.subarray(HEAD_BYTES);
  if (bytes[2] === MESSAGE_CODE.piece) return { kind: 'piece', bytes: body };
  if (bytes[2] !== MESSAGE_CODE.note || body.length > MAX_NOTE_BYTES) return null;
  const note = readNote(jsonOf(body));
  return note === null ? null : { kind: 'note', note };
};

export { unpackHideMessage };
