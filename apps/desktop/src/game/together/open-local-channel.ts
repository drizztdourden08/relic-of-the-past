/* @layer bridge-wasm @kind logic */
import type { Channel, ChannelEvents } from '@rotp/play-together';

const NOTE = { message: 0, joined: 1, left: 2 } as const;
const TO_ALL = 0xff;

/** The way to other games on this computer, through the relay of the development build. */
const openLocalChannel = (port: number): Channel => {
  const socket = new WebSocket(`ws://127.0.0.1:${port}`);
  socket.binaryType = 'arraybuffer';
  let events: ChannelEvents | null = null;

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
