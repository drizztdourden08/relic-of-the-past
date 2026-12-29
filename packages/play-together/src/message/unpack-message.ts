/* @layer shared-together @kind logic */
import { readPose } from '../pose/read-pose';
import { bytesToHash } from './hash-bytes';
import { HASH_BYTES, HEAD_BYTES, MAX_NAME_BYTES, MAX_SHEET_BYTES, MESSAGE_CODE, MESSAGE_VERSION, POSE_HEAD_BYTES } from './message.constants';
import type { HelloMessage, Message, PoseMessage } from './message.type';
import { trimName } from './trim-name';

const unpackPose = (bytes: Uint8Array): PoseMessage | null => {
  if (bytes.length < POSE_HEAD_BYTES) return null;
  const pose = readPose(bytes.subarray(POSE_HEAD_BYTES));
  if (pose === null) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return { kind: 'pose', seq: view.getUint16(2, true), at: view.getUint32(4, true), pose };
};

const unpackHello = (bytes: Uint8Array): HelloMessage | null => {
  const length = bytes[HEAD_BYTES] ?? 0;
  const nameEnd = HEAD_BYTES + 1 + length;
  const rest = bytes.length - nameEnd;
  if (length > MAX_NAME_BYTES || (rest !== 0 && rest !== HASH_BYTES)) return null;
  const name = trimName(new TextDecoder().decode(bytes.subarray(HEAD_BYTES + 1, nameEnd)), MAX_NAME_BYTES);
  return { kind: 'hello', name, sheet: rest === 0 ? null : bytesToHash(bytes.subarray(nameEnd)) };
};

/** Reads a message from another game. Null for anything broken, oversized or of another version. */
const unpackMessage = (bytes: Uint8Array): Message | null => {
  if (bytes[0] !== MESSAGE_VERSION) return null;
  const body = bytes.length - HEAD_BYTES;
  switch (bytes[1]) {
    case MESSAGE_CODE.pose:
      return unpackPose(bytes);
    case MESSAGE_CODE.hello:
      return unpackHello(bytes);
    case MESSAGE_CODE['want-sheet']:
      return body === HASH_BYTES ? { kind: 'want-sheet', sheet: bytesToHash(bytes.subarray(HEAD_BYTES)) } : null;
    case MESSAGE_CODE.sheet:
      return body > 0 && body <= MAX_SHEET_BYTES ? { kind: 'sheet', bytes: bytes.slice(HEAD_BYTES) } : null;
    default:
      return null;
  }
};

export { unpackMessage };
