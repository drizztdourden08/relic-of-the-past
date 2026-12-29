/* @layer shared-together @kind logic */
import { writePose } from '../pose/write-pose';
import { hashToBytes } from './hash-bytes';
import { MAX_NAME_BYTES, MESSAGE_CODE, MESSAGE_VERSION, POSE_HEAD_BYTES } from './message.constants';
import type { Message, PoseMessage } from './message.type';
import { trimName } from './trim-name';

const head = (kind: Message['kind']): number[] => [MESSAGE_VERSION, MESSAGE_CODE[kind]];

const packPose = ({ seq, at, pose }: PoseMessage): Uint8Array<ArrayBuffer> => {
  const body = writePose(pose);
  const bytes = new Uint8Array(POSE_HEAD_BYTES + body.length);
  const view = new DataView(bytes.buffer);
  bytes.set(head('pose'));
  view.setUint16(2, seq & 0xffff, true);
  view.setUint32(4, at >>> 0, true);
  bytes.set(body, POSE_HEAD_BYTES);
  return bytes;
};

/** A message as it travels. Its first byte is the version, its second the kind. */
const packMessage = (message: Message): Uint8Array<ArrayBuffer> => {
  switch (message.kind) {
    case 'pose':
      return packPose(message);
    case 'hello': {
      const name = new TextEncoder().encode(trimName(message.name, MAX_NAME_BYTES));
      const sheet = message.sheet === null ? [] : hashToBytes(message.sheet);
      return Uint8Array.from([...head('hello'), name.length, ...name, ...sheet]);
    }
    case 'want-sheet':
      return Uint8Array.from([...head('want-sheet'), ...hashToBytes(message.sheet)]);
    case 'sheet': {
      const bytes = new Uint8Array(2 + message.bytes.length);
      bytes.set(head('sheet'));
      bytes.set(message.bytes, 2);
      return bytes;
    }
  }
};

export { packMessage };
