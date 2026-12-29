/* @layer electron-main @kind logic */
import { FRAME_LIMITS } from './server.constants';

const socketFrameHead = (opcode: number, length: number): Buffer => {
  const { final, short, medium } = FRAME_LIMITS;
  if (length < short) return Buffer.from([final | opcode, length]);
  if (length < medium) {
    const head = Buffer.alloc(4);
    head[0] = final | opcode;
    head[1] = 126;
    head.writeUInt16BE(length, 2);
    return head;
  }
  const head = Buffer.alloc(10);
  head[0] = final | opcode;
  head[1] = 127;
  head.writeBigUInt64BE(BigInt(length), 2);
  return head;
};

export { socketFrameHead };
