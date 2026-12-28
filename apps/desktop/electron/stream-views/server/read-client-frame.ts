/* @layer electron-main @kind logic */
import { CLIENT_FRAME_LIMIT_BYTES } from './server.constants';

interface ClientFrame { opcode: number; payload: Buffer; rest: Buffer }

const MASK_BYTES = 4;

const lengthOf = (data: Buffer): { length: number; at: number } | null => {
  const short = data[1] & 0x7f;
  if (short < 126) return { length: short, at: 2 };
  if (short === 127) return { length: Number.POSITIVE_INFINITY, at: 10 };
  return data.length < 4 ? null : { length: data.readUInt16BE(2), at: 4 };
};

const readClientFrame = (data: Buffer): ClientFrame | 'more' | 'bad' => {
  if (data.length < 2) return 'more';
  const size = lengthOf(data);
  if (!size) return 'more';
  const masked = (data[1] & 0x80) !== 0;
  if (!masked || size.length > CLIENT_FRAME_LIMIT_BYTES) return 'bad';
  const start = size.at + MASK_BYTES;
  if (data.length < start + size.length) return 'more';
  const payload = Buffer.alloc(size.length);
  for (let at = 0; at < size.length; at += 1) payload[at] = data[start + at] ^ data[size.at + (at % MASK_BYTES)];
  return { opcode: data[0] & 0x0f, payload, rest: data.subarray(start + size.length) };
};

export { readClientFrame };
export type { ClientFrame };
