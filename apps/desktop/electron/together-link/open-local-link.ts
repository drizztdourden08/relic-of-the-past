/* @layer electron-main @kind logic */
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { portFor } from '@rotp/hub-contracts';
import { logToRenderer } from '../lib/renderer-log';
import { createRelay } from './create-relay';
import { LOCAL_HOST, WEBSOCKET_GUID } from './together-link.constants';

const isBusyPort = (error: NodeJS.ErrnoException): boolean => error.code === 'EADDRINUSE';

/**
 * Opens the way between games on this computer. The first game holds the relay; for the next ones the port is
 * taken, and they join the one that stands.
 */
const openLocalLink = (): void => {
  const relay = createRelay();
  const server = createServer((_request, response) => response.writeHead(404).end());
  server.on('upgrade', (request, socket) => {
    const key = request.headers['sec-websocket-key'];
    if (key === undefined) {
      socket.destroy();
      return;
    }
    const accept = createHash('sha1').update(key + WEBSOCKET_GUID).digest('base64');
    socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
    relay.join(socket);
  });
  server.on('error', (error: NodeJS.ErrnoException) => {
    if (!isBusyPort(error)) logToRenderer('app', 'warn', `[Together] The local link did not open: ${error.message}`);
  });
  server.listen(portFor('together'), LOCAL_HOST);
};

export { openLocalLink };
