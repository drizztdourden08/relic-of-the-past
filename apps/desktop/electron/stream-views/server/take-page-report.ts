/* @layer electron-main @kind logic */
import { isRecord } from '@rotp/stream-views';
import { readClientFrame } from './read-client-frame';
import { OPCODE } from './server.constants';
import type { Client } from './server.type';
import { socketFrameHead } from './socket-frame';

const known = (value: unknown): number | null => (typeof value === 'number' && Number.isFinite(value) ? value : null);

const amount = (value: unknown): number => known(value) ?? 0;

const readReport = (client: Client, text: string): void => {
  try {
    const message: unknown = JSON.parse(text);
    if (!isRecord(message) || message.report !== 'sound' || !isRecord(message.sound)) return;
    const { underruns, bufferedMs, driftPpm, delayMs } = message.sound;
    client.soundReport = { underruns: amount(underruns), bufferedMs: amount(bufferedMs), driftPpm: amount(driftPpm), delayMs: known(delayMs) };
  } catch {
    client.soundReport = null;
  }
};

const takePageData = (client: Client, chunk: Buffer): void => {
  client.pending = Buffer.concat([client.pending, chunk]);
  for (;;) {
    const frame = readClientFrame(client.pending);
    if (frame === 'more') return;
    if (frame === 'bad') return void client.socket.destroy();
    client.pending = frame.rest;
    if (frame.opcode === OPCODE.close) return void client.socket.end(socketFrameHead(OPCODE.close, 0));
    if (frame.opcode === OPCODE.text) readReport(client, frame.payload.toString('utf8'));
  }
};

export { takePageData };
