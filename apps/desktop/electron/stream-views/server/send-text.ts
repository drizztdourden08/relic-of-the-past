/* @layer electron-main @kind logic */
import { OPCODE, STUCK_LIMIT_BYTES } from './server.constants';
import type { Client } from './server.type';
import { writeToClient } from './write-to-client';

const sendText = (client: Client, text: string): void => {
  if (client.socket.writableLength > STUCK_LIMIT_BYTES) {
    client.socket.destroy();
    return;
  }
  writeToClient(client, OPCODE.text, Buffer.from(text, 'utf8'));
};

export { sendText };
