/* @layer electron-main @kind logic */
import { createServer } from 'http';
import type { Socket } from 'net';
import { createAcceptSocket } from './accept-socket';
import { createAnswerRequest } from './answer-request';
import { LISTEN_REFUSALS } from './server.constants';
import type { ListenerState } from './server.type';
import type { ListenerScope, ServerState } from './server-state.type';

interface ListenerPlan { address: string; port: number; scope: ListenerScope; onState: () => void }

const openListener = ({ address, port, scope, onState }: ListenerPlan, serverState: ServerState) => {
  const sockets = new Set<Socket>();
  const state: ListenerState = { listening: false, refused: null };
  const server = createServer(createAnswerRequest(scope, serverState));
  const settle = (next: ListenerState): void => {
    Object.assign(state, next);
    onState();
  };

  server.on('upgrade', createAcceptSocket(scope, serverState));
  server.on('connection', (socket) => {
    sockets.add(socket);
    socket.on('close', () => sockets.delete(socket));
  });
  server.on('error', (error: NodeJS.ErrnoException) => {
    settle({ listening: false, refused: LISTEN_REFUSALS.get(error.code ?? '') ?? 'failed' });
  });
  server.on('listening', () => settle({ listening: true, refused: null }));
  server.listen(port, address);

  const close = (): void => {
    server.close();
    for (const socket of sockets) socket.destroy();
    state.listening = false;
  };

  return { address, state, close };
};

type Listener = ReturnType<typeof openListener>;

export { openListener };
export type { Listener };
