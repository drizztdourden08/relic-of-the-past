/* @layer electron-main @kind logic */
import { createHash } from 'crypto';
import type { IncomingMessage } from 'http';
import type { Duplex } from 'stream';
import type { Socket } from 'net';
import { checkRequest } from '@rotp/stream-views';
import type { FeedSetup } from '@rotp/stream-views';
import { isPreview } from './is-preview';
import { readTarget } from './read-target';
import { requestFacts } from './request-facts';
import { sendText } from './send-text';
import { WEBSOCKET_GUID } from './server.constants';
import type { ServerConfig, Watch } from './server.type';
import type { ListenerScope, ServerState } from './server-state.type';
import { takePageData } from './take-page-report';
import { watchOf } from './watch-of';

const refuse = (socket: Duplex, line: string): void => {
  socket.on('error', () => socket.destroy());
  socket.end(`HTTP/1.1 ${line}\r\nconnection: close\r\ncontent-length: 0\r\n\r\n`);
};

const setupOf = ({ route, path }: Watch, config: ServerConfig, fromNetwork: boolean): FeedSetup => ({
  setup: {
    route,
    options: route ? config.routes[route].options : {},
    scene: config.scenes.find(({ id }) => path.endsWith(`/${id}`) && route === null) ?? null,
    fromNetwork,
    labels: { play: config.soundLabel },
  },
});

const findWatch = (request: IncomingMessage, scope: ListenerScope, state: ServerState): Watch | string => {
  const parsed = readTarget(request);
  if (!parsed) return '400 Bad Request';
  const config = state.config();
  const refusal = checkRequest(requestFacts(request, parsed.url, scope, state), { hosts: scope.hosts, networkKey: config.networkKey });
  if (refusal) return '403 Forbidden';
  const isSocket = request.headers.upgrade?.toLowerCase() === 'websocket' && typeof request.headers['sec-websocket-key'] === 'string';
  if (!isSocket) return '400 Bad Request';
  return watchOf(parsed.path, config) ?? '404 Not Found';
};

const createAcceptSocket = (scope: ListenerScope, state: ServerState) => (request: IncomingMessage, duplex: Duplex): void => {
  const watch = findWatch(request, scope, state);
  if (typeof watch === 'string') return refuse(duplex, watch);
  const socket = duplex as Socket;
  const accept = createHash('sha1').update(`${String(request.headers['sec-websocket-key'])}${WEBSOCKET_GUID}`).digest('base64');
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nupgrade: websocket\r\nconnection: Upgrade\r\nsec-websocket-accept: ${accept}\r\n\r\n`);
  socket.setNoDelay(true);
  const client = state.clients.add(socket, watch, { from: scope.from, preview: isPreview(request, scope) });
  socket.on('data', (chunk: Buffer) => takePageData(client, chunk));
  sendText(client, JSON.stringify(setupOf(watch, state.config(), scope.from === 'network')));
  state.store.greet(client);
  return undefined;
};

export { createAcceptSocket };
