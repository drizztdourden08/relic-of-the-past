/* @layer electron-main @kind entry */
import { peerKindOf } from '@rotp/stream-views';
import { createStreamServer } from './create-stream-server';
import type { HostMessage, ServerMessage, StreamServer } from './server.type';

const running: { server: StreamServer | null } = { server: null };

const post = (message: ServerMessage): void => process.parentPort.postMessage(message);

process.parentPort.on('message', ({ data, ports }) => {
  const message = data as HostMessage;
  if (message.type === 'feed') {
    const [port] = ports;
    if (port && running.server) running.server.acceptFeed(port);
    return;
  }
  if (running.server) running.server.configure(message.config);
  else running.server = createStreamServer(message.config, { peerKindOf, onStatus: (status) => post({ type: 'status', status }) });
});
