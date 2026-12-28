/* @layer electron-main @kind logic */
const SHORT_LIMIT = 126;

const MEDIUM_LIMIT = 65536;

const FIN = 0x80;

const socketFrameHead = (opcode: number, length: number): Buffer => {
  if (length < SHORT_LIMIT) return Buffer.from([FIN | opcode, length]);
  if (length < MEDIUM_LIMIT) {
    const head = Buffer.alloc(4);
    head[0] = FIN | opcode;
    head[1] = 126;
    head.writeUInt16BE(length, 2);
    return head;
  }
  const head = Buffer.alloc(10);
  head[0] = FIN | opcode;
  head[1] = 127;
  head.writeBigUInt64BE(BigInt(length), 2);
  return head;
};

export { socketFrameHead };
