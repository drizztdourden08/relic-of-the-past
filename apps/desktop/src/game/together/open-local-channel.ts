/* @layer bridge-wasm @kind logic */
import type { Channel, ChannelEvents } from '@rotp/play-together';
import { NOTE, TO_ALL } from './open-local-channel.constants';

const openLocalChannel = (port: number): Channel => {
  const socket = new WebSocket(`ws://127.0.0.1:${port}`);
  socket.binaryType = 'arraybuffer';
  let events: ChannelEvents | null = null;

  socket.addEventListener('open', () => events?.opened());
  socket.addEventListener('message', ({ data }: MessageEvent<unknown>) => {
    if (!(data instanceof ArrayBuffer)) return;
    const bytes = new Uint8Array(data);
    const from = String(bytes[1]);
    if (bytes[0] === NOTE.message) events?.message(from, bytes.subarray(2));
    if (bytes[0] === NOTE.joined) events?.joined(from);
    if (bytes[0] === NOTE.left) events?.left(from);
  });

  return {
    send: (bytes, to) => {
      if (socket.readyState !== WebSocket.OPEN) return;
      const framed = new Uint8Array(bytes.length + 1);
      framed[0] = to === undefined ? TO_ALL : Number(to);
      framed.set(bytes, 1);
      socket.send(framed);
    },
    listen: (listener) => { events = listener; },
    close: () => socket.close(),
  };
};

export { openLocalChannel };
