/* @layer electron-main @kind logic */
import { randomBytes } from 'node:crypto';
import { request } from 'node:http';
import type { TLSSocket } from 'node:tls';
import { createSocketTransport, upgradeResponse } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { SocketTransport } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { HomeSocketRequest } from '@app/ipc/home-link-contract.type';
import { ANSWER_TIMEOUT_MS, KEY_BYTES } from './home-link.constants';

const upgradeHome = (socket: TLSSocket, { host, port, path }: Pick<HomeSocketRequest, 'host' | 'port' | 'path'>): Promise<SocketTransport | null> => new Promise((resolve) => {
  const key = randomBytes(KEY_BYTES).toString('base64');
  const asked = request({
    host, port, path, createConnection: () => socket,
    headers: { Connection: 'Upgrade', Upgrade: 'websocket', 'Sec-WebSocket-Key': key, 'Sec-WebSocket-Version': '13' },
  });
  const refuse = (): void => {
    socket.destroy();
    resolve(null);
  };
  asked.setTimeout(ANSWER_TIMEOUT_MS, refuse);
  asked.once('response', refuse);
  asked.on('error', refuse);
  asked.once('upgrade', ({ headers }, _socket, head) => {
    socket.setTimeout(0);
    if (!upgradeResponse(key).includes(`Sec-WebSocket-Accept: ${headers['sec-websocket-accept']}\r\n`)) {
      refuse();
      return;
    }
    if (head.length > 0) socket.unshift(head);
    resolve(createSocketTransport(socket, { client: true }));
  });
  asked.end();
});

export { upgradeHome };
