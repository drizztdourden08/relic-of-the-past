/* @layer packages @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { fromBase64, toBase64 } from './base64';
import { send } from './send';
import type { StandInCtx } from './stand-in.type';

type Message<T extends PlayServerMessage['type']> = Extract<PlayServerMessage, { type: T }>;

const beginUpload = (ctx: StandInCtx, need: readonly string[]): void => {
  const [sha256] = need;
  const { setupData } = ctx.config;
  if (sha256 === undefined || setupData === undefined) return;
  ctx.seq += 1;
  send(ctx, { type: 'upload.begin', seq: ctx.seq, sha256, kind: 'setup', size: setupData.length });
};

const onUploadReady = (ctx: StandInCtx, { sha256, offset }: Message<'upload.ready'>): void => {
  const { setupData } = ctx.config;
  if (setupData === undefined) return;
  for (let at = offset; at < setupData.length; at += ctx.chunkBytes) {
    send(ctx, { type: 'upload.chunk', sha256, offset: at, data: toBase64(setupData.subarray(at, at + ctx.chunkBytes)) });
  }
};

const downloadSetup = (ctx: StandInCtx, fileId: string): Promise<Uint8Array> => new Promise((done) => {
  ctx.downloads.set(fileId, { parts: [], done });
  ctx.seq += 1;
  send(ctx, { type: 'file.get', seq: ctx.seq, fileId });
});

const onFileChunk = (ctx: StandInCtx, { fileId, data }: Message<'file.chunk'>): void => {
  ctx.downloads.get(fileId)?.parts.push(fromBase64(data));
};

const onFileDone = (ctx: StandInCtx, { fileId }: Message<'file.done'>): void => {
  const download = ctx.downloads.get(fileId);
  if (download === undefined) return;
  ctx.downloads.delete(fileId);
  const whole = new Uint8Array(download.parts.reduce((sum, part) => sum + part.length, 0));
  let at = 0;
  for (const part of download.parts) {
    whole.set(part, at);
    at += part.length;
  }
  download.done(whole);
};

export { beginUpload, downloadSetup, onFileChunk, onFileDone, onUploadReady };
