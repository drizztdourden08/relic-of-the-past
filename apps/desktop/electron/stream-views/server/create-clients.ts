/* @layer electron-main @kind logic */
import type { Socket } from 'net';
import type { Demand, SliceKind, StreamClient } from '@rotp/stream-views';
import type { Client, Watch } from './server.type';

const MEGABIT = 1_000_000;

const round = (value: number): number => Math.round(value * 10) / 10;

const createClients = (onChange: () => void) => {
  const all = new Map<number, Client>();
  let nextId = 1;

  const remove = (client: Client): void => {
    if (all.delete(client.id)) onChange();
  };

  const add = (socket: Socket, watch: Watch, { from, preview }: Pick<Client, 'from' | 'preview'>): Client => {
    const client: Client = {
      ...watch, id: nextId, socket, from, preview, address: socket.remoteAddress ?? '', sentFrames: 0, sentBytes: 0, pending: Buffer.alloc(0), soundReport: null, hold: null,
    };
    nextId += 1;
    all.set(client.id, client);
    socket.on('close', () => remove(client));
    socket.on('end', () => socket.destroy());
    socket.on('error', () => socket.destroy());
    onChange();
    return client;
  };

  const demand = (): Demand => {
    const kinds = new Set<SliceKind>();
    for (const client of all.values()) client.needs.forEach((kind) => kinds.add(kind));
    const clients = [...all.values()];
    return {
      kinds: [...kinds].sort(),
      frames: clients.some(({ frames }) => frames),
      bare: clients.some(({ bare }) => bare),
      sound: clients.some(({ sound, preview }) => sound && !preview),
    };
  };

  const drop = (keep: (client: Client) => boolean): void => {
    for (const client of [...all.values()]) if (!keep(client)) client.socket.destroy();
  };

  const takeRates = (seconds: number): StreamClient[] => [...all.values()].filter(({ preview }) => !preview).map((client) => {
    const { id, from, address, path, sentFrames, sentBytes, soundReport } = client;
    client.sentFrames = 0;
    client.sentBytes = 0;
    return {
      id, from, address, path, sound: soundReport,
      framesPerSecond: round(sentFrames / seconds),
      megabitsPerSecond: round((sentBytes * 8) / MEGABIT / seconds),
    };
  });

  return { add, demand, drop, takeRates, list: (): Client[] => [...all.values()], size: (): number => all.size };
};

type Clients = ReturnType<typeof createClients>;

export { createClients };
export type { Clients };
