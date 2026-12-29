/* @layer electron-main @kind logic */
import { LENGTH_16, OPCODE } from './together-link.constants';

/** One binary WebSocket frame of up to 65535 bytes, as a server sends it. */
const writeFrame = (payload: Buffer): Buffer => {
  const head = payload.length < LENGTH_16 ? Buffer.from([0x80 | OPCODE.binary, payload.length]) : Buffer.alloc(4);
  if (payload.length >= LENGTH_16) {
    head.writeUInt8(0x80 | OPCODE.binary, 0);
    head.writeUInt8(LENGTH_16, 1);
    head.writeUInt16BE(payload.length, 2);
  }
  return Buffer.concat([head, payload]);
};

export { writeFrame };
