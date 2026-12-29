/* @layer electron-main @kind logic */
import { OPCODE, QUEUE_LIMIT_BYTES } from './server.constants';
import type { Client } from './server.type';
import { writeToClient } from './write-to-client';

const sendNewest = (client: Client, payload: Buffer): boolean => {
  if (client.socket.writableLength > QUEUE_LIMIT_BYTES) return false;
  writeToClient(client, OPCODE.binary, payload);
  client.sentBytes += payload.length;
  return true;
};

export { sendNewest };
