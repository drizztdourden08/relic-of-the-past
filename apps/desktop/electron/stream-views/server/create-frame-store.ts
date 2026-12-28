/* @layer electron-main @kind logic */
import { BINARY_KIND } from '@rotp/stream-views';
import type { Demand, PictureKind } from '@rotp/stream-views';
import { packFrame } from './pack-frame';
import { sendNewest } from './send-newest';
import type { Client, KeptFrame } from './server.type';
import type { Clients } from './server-state.type';

const wants = ({ frames, bare }: Client | Demand, kind: PictureKind): boolean => {
  if (kind === BINARY_KIND.frame) return frames;
  return kind === BINARY_KIND.bare ? bare : frames || bare;
};

const createFrameStore = (clients: Clients) => {
  const kept = new Map<PictureKind, KeptFrame>();

  const frameFor = (frame: KeptFrame, client: Client): Buffer => {
    if (client.from === 'this-computer') return frame.raw;
    frame.packed ??= packFrame(frame.raw);
    return frame.packed;
  };

  const send = (client: Client, kind: PictureKind, frame: KeptFrame): void => {
    if (!wants(client, kind)) return;
    if (sendNewest(client, frameFor(frame, client)) && kind !== BINARY_KIND.clean) client.sentFrames += 1;
  };

  return {
    take: (kind: PictureKind, raw: Buffer): void => {
      const frame = { raw, packed: null };
      kept.set(kind, frame);
      clients.list().forEach((client) => send(client, kind, frame));
    },
    greet: (client: Client): void => kept.forEach((frame, kind) => send(client, kind, frame)),
    prune: (demand: Demand): void => {
      for (const kind of [...kept.keys()]) if (!wants(demand, kind)) kept.delete(kind);
    },
    clear: (): void => kept.clear(),
  };
};

export { createFrameStore };
