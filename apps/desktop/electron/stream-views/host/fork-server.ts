/* @layer electron-main @kind logic */
import { utilityProcess } from 'electron';
import type { MessagePortMain } from 'electron';
import type { ServerStatus } from '@rotp/stream-views';
import serverPath from '../server/server.process?modulePath';
import type { HostMessage, ServerConfig, ServerMessage } from '../server/server.type';

interface ForkHooks { onStatus: (status: ServerStatus) => void; onExit: () => void }

const forkServer = ({ onStatus, onExit }: ForkHooks) => {
  const child = utilityProcess.fork(serverPath, [], { serviceName: 'Stream views', stdio: 'ignore' });
  const post = (message: HostMessage, ports: MessagePortMain[] = []): void => child.postMessage(message, ports);

  child.on('message', (message: ServerMessage) => {
    if (message.type === 'status') onStatus(message.status);
  });
  child.once('exit', onExit);

  return {
    configure: (config: ServerConfig): void => post({ type: 'configure', config }),
    feed: (port: MessagePortMain): void => post({ type: 'feed' }, [port]),
    kill: (): void => void child.kill(),
  };
};

type ServerChild = ReturnType<typeof forkServer>;

export { forkServer };
export type { ServerChild };
