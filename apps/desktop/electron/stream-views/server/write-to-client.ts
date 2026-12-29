/* @layer electron-main @kind logic */
import type { Client } from './server.type';
import { socketFrameHead } from './socket-frame';

const writeToClient = ({ socket }: Client, opcode: number, payload: Buffer): void => {
  socket.cork();
  socket.write(socketFrameHead(opcode, payload.length));
  socket.write(payload);
  socket.uncork();
};

export { writeToClient };
