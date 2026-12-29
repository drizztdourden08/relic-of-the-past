/* @layer renderer-lib @kind logic */
import { lobbyUrlCandidates } from '@drizztdourden08/brock-randomizer/archipelago';
import type { OpenWire, WireEvents } from '@rotp/race-lobby';

const listen = (socket: WebSocket, { onOpen, onText, onClose }: WireEvents, next: () => void): void => {
  let opened = false;
  socket.addEventListener('open', () => {
    opened = true;
    onOpen();
  });
  socket.addEventListener('message', ({ data }) => { if (typeof data === 'string') onText(data); });
  socket.addEventListener('close', () => (opened ? onClose() : next()));
};

const openWire: OpenWire = (server, events) => {
  const urls = lobbyUrlCandidates(server);
  const link: { socket: WebSocket | null; stopped: boolean } = { socket: null, stopped: false };
  const connect = (): void => {
    const url = urls.shift();
    if (url === undefined || link.stopped) {
      events.onClose();
      return;
    }
    link.socket = new WebSocket(url);
    listen(link.socket, events, connect);
  };
  queueMicrotask(connect);
  return {
    send: (text) => { if (link.socket?.readyState === WebSocket.OPEN) link.socket.send(text); },
    close: () => {
      link.stopped = true;
      link.socket?.close();
    },
  };
};

export { openWire };
