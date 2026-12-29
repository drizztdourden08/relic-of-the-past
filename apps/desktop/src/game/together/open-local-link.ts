/* @layer bridge-wasm @kind logic */
import type { Channel, RoomList } from '@rotp/play-together';
import { NOTE, TO_ALL, TO_LIST } from './open-local-link.constants';
import { readEntry } from './read-entry';
import type { RoomLink } from './together.type';

const openLocalLink = (port: number): RoomLink => {
  const socket = new WebSocket(`ws://127.0.0.1:${port}`);
  socket.binaryType = 'arraybuffer';
  let events: Parameters<Channel['listen']>[0] | null = null;
  let ears: Parameters<RoomList['listen']>[0] | null = null;

  const send = (to: number, bytes: Uint8Array): void => {
    if (socket.readyState !== WebSocket.OPEN) return;
    const framed = new Uint8Array(bytes.length + 1);
    framed[0] = to;
    framed.set(bytes, 1);
    socket.send(framed);
  };

  socket.addEventListener('open', () => events?.opened());
  socket.addEventListener('message', ({ data }: MessageEvent<unknown>) => {
    if (!(data instanceof ArrayBuffer)) return;
    const bytes = new Uint8Array(data);
    const from = String(bytes[1]);
    if (bytes[0] === NOTE.message) events?.message(from, bytes.subarray(2));
    if (bytes[0] === NOTE.joined) events?.joined(from);
    if (bytes[0] === NOTE.left) events?.left(from);
    if (bytes[0] === NOTE.listed) ears?.heard(readEntry(bytes.subarray(2)));
    if (bytes[0] === NOTE.caughtUp) ears?.caughtUp();
  });

  return {
    channel: {
      send: (bytes, to) => send(to === undefined ? TO_ALL : Number(to), bytes),
      listen: (listener) => { events = listener; },
      close: () => socket.close(),
    },
    list: {
      append: (entry) => send(TO_LIST, new TextEncoder().encode(JSON.stringify(entry))),
      listen: (listener) => { ears = listener; },
    },
  };
};

export { openLocalLink };
