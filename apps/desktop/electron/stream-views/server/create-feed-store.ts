/* @layer electron-main @kind logic */
import {
  BINARY_HEADER_BYTES, BINARY_KIND, BYTES_PER_PIXEL, STREAM_ROUTES, isRecord, readAudioHeader, readBinaryKind, readFrameHeader,
} from '@rotp/stream-views';
import type { Demand, PictureKind, SliceKind } from '@rotp/stream-views';
import type { Clients } from './create-clients';
import { createFrameStore } from './create-frame-store';
import { sendNewest, sendText } from './send-to-client';
import type { Client } from './server.type';

const SLICE_KINDS: ReadonlySet<string> = new Set(STREAM_ROUTES.flatMap(({ needs }) => needs));

const viewOf = (data: Buffer): DataView => new DataView(data.buffer, data.byteOffset, data.byteLength);

const pictureKindOf = (data: Buffer): PictureKind | null => {
  const header = readFrameHeader(viewOf(data));
  if (!header) return null;
  return data.length === BINARY_HEADER_BYTES + header.width * header.height * BYTES_PER_PIXEL ? header.kind : null;
};

const createFeedStore = (clients: Clients) => {
  const slices = new Map<SliceKind, string>();
  const frames = createFrameStore(clients);
  const kept: { glyphs: Buffer | null } = { glyphs: null };

  const takeAudio = (data: Buffer): void => {
    if (!readAudioHeader(viewOf(data))) return;
    for (const client of clients.list()) if (client.sound) sendNewest(client, data);
  };

  const takeBinary = (data: Buffer): void => {
    if (readBinaryKind(viewOf(data)) === BINARY_KIND.audio) return takeAudio(data);
    const kind = pictureKindOf(data);
    if (kind !== null) frames.take(kind, data);
    return undefined;
  };

  const takeSlice = (kind: SliceKind, message: unknown): void => {
    const text = JSON.stringify(message);
    slices.set(kind, text);
    for (const client of clients.list()) if (client.needs.includes(kind)) sendText(client, text);
  };

  const take = (data: unknown): void => {
    if (data instanceof ArrayBuffer) return takeBinary(Buffer.from(data));
    if (ArrayBuffer.isView(data)) return takeBinary(Buffer.from(data.buffer, data.byteOffset, data.byteLength));
    if (!isRecord(data)) return undefined;
    if (data.asset === 'glyphs' && data.bytes instanceof ArrayBuffer) kept.glyphs = Buffer.from(data.bytes);
    if (typeof data.kind === 'string' && SLICE_KINDS.has(data.kind) && isRecord(data.slice)) takeSlice(data.kind as SliceKind, data);
    return undefined;
  };

  const greet = (client: Client): void => {
    for (const kind of client.needs) {
      const text = slices.get(kind);
      if (text !== undefined) sendText(client, text);
    }
    frames.greet(client);
  };

  const prune = (demand: Demand): void => {
    for (const kind of [...slices.keys()]) if (!demand.kinds.includes(kind)) slices.delete(kind);
    frames.prune(demand);
  };

  const clear = (): void => {
    slices.clear();
    frames.clear();
  };

  return { take, greet, prune, clear, glyphs: (): Buffer | null => kept.glyphs };
};

type FeedStore = ReturnType<typeof createFeedStore>;

export { createFeedStore };
export type { FeedStore };
