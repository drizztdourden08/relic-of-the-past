/* @layer renderer-lib @kind logic */
import type { CreateSocket } from '@drizztdourden08/brock-randomizer/archipelago';
import type { Line, LineEvents } from './home-link.type';

const plainLine = (createSocket: CreateSocket, url: string, { message, close }: LineEvents): Promise<Line | null> => new Promise((resolve) => {
  const socket = createSocket(url);
  let isOpen = false;
  socket.onOpen(() => {
    isOpen = true;
    resolve(socket);
  });
  socket.onMessage(message);
  socket.onClose((code) => {
    if (isOpen) close(code);
    else resolve(null);
  });
});

export { plainLine };
