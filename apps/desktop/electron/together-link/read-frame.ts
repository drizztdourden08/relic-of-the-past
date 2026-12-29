/* @layer electron-main @kind logic */
import { LENGTH_16, LENGTH_64, MASK_BYTES, MAX_FRAME_BYTES } from './together-link.constants';

interface Frame {
  opcode: number;
  payload: Buffer;
  /** How many bytes of the input the frame took. */
  size: number;
}

/** The first WebSocket frame in |data|: null while it is incomplete. Throws for one nobody here sends. */
const readFrame = (data: Buffer): Frame | null => {
  if (data.length < 2) return null;
  const opcode = data.readUInt8(0) & 0xf;
  const second = data.readUInt8(1);
  const short = second & 0x7f;
  const head = short === LENGTH_16 ? 4 : 2;
  if (short === LENGTH_64 || (second & 0x80) === 0) throw new Error('unexpected frame');
  if (data.length < head + MASK_BYTES) return null;
  const length = short === LENGTH_16 ? data.readUInt16BE(2) : short;
  const from = head + MASK_BYTES;
  if (length > MAX_FRAME_BYTES) throw new Error('frame too long');
  if (data.length < from + length) return null;
  const mask = data.subarray(head, from);
  const payload = Buffer.from(data.subarray(from, from + length).map((byte, i) => byte ^ mask.readUInt8(i % MASK_BYTES)));
  return { opcode, payload, size: from + length };
};

export { readFrame };
