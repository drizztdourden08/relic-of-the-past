/* @layer electron-main @kind logic */
import { OPCODE, QUEUE_LIMIT_BYTES, STUCK_LIMIT_BYTES } from './server.constants';
import type { Client } from './server.type';
import { socketFrameHead } from './socket-frame';

const write = ({ socket }: Client, opcode: number, payload: Buffer): void => {
  socket.cork();
  socket.write(socketFrameHead(opcode, payload.length));
  socket.write(payload);
  socket.uncork();
};

const sendText = (client: Client, text: string): void => {
  if (client.socket.writableLength > STUCK_LIMIT_BYTES) {
    client.socket.destroy();
    return;
  }
  write(client, OPCODE.text, Buffer.from(text, 'utf8'));
};

const sendNewest = (client: Client, payload: Buffer): boolean => {
  if (client.socket.writableLength > QUEUE_LIMIT_BYTES) return false;
  write(client, OPCODE.binary, payload);
  client.sentBytes += payload.length;
  return true;
};

export { sendNewest, sendText };
