/* @layer electron-main @kind logic */
import {
  BINARY_HEADER_BYTES, BINARY_KIND, BYTES_PER_PIXEL, STREAM_ROUTES, isRecord, readAudioHeader, readBinaryKind, readFrameHeader,
} from '@rotp/stream-views';
import type { Demand, SliceKind } from '@rotp/stream-views';
import type { Clients } from './create-clients';
import { packFrame } from './pack-frame';
import { sendNewest, sendText } from './send-to-client';
import type { Client } from './server.type';

interface KeptFrame { raw: Buffer; packed: Buffer | null }

const SLICE_KINDS: ReadonlySet<string> = new Set(STREAM_ROUTES.flatMap(({ needs }) => needs));

const viewOf = (data: Buffer): DataView => new DataView(data.buffer, data.byteOffset, data.byteLength);

const isFrame = (data: Buffer): boolean => {
  const header = readFrameHeader(viewOf(data));
  return header !== null && data.length === BINARY_HEADER_BYTES + header.width * header.height * BYTES_PER_PIXEL;
};

const createFeedStore = (clients: Clients) => {
  const slices = new Map<SliceKind, string>();
  const kept: { frame: KeptFrame | null; glyphs: Buffer | null } = { frame: null, glyphs: null };

  const frameFor = (frame: KeptFrame, client: Client): Buffer => {
    if (client.from === 'this-computer') return frame.raw;
    frame.packed ??= packFrame(frame.raw);
    return frame.packed;
  };

  const sendFrame = (client: Client): void => {
    if (kept.frame && client.frames && sendNewest(client, frameFor(kept.frame, client))) client.sentFrames += 1;
  };

  const takeBinary = (data: Buffer): void => {
    const kind = readBinaryKind(viewOf(data));
    if (kind === BINARY_KIND.frame && isFrame(data)) {
      kept.frame = { raw: data, packed: null };
      clients.list().forEach(sendFrame);
    }
    if (kind === BINARY_KIND.audio && readAudioHeader(viewOf(data))) {
      for (const client of clients.list()) if (client.sound) sendNewest(client, data);
    }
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
    sendFrame(client);
  };

  const prune = ({ kinds, frames }: Demand): void => {
    for (const kind of [...slices.keys()]) if (!kinds.includes(kind)) slices.delete(kind);
    if (!frames) kept.frame = null;
  };

  const clear = (): void => {
    slices.clear();
    kept.frame = null;
  };

  return { take, greet, prune, clear, glyphs: (): Buffer | null => kept.glyphs };
};

type FeedStore = ReturnType<typeof createFeedStore>;

export { createFeedStore };
export type { FeedStore };
