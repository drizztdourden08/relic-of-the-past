/* @layer electron-main @kind logic */
import { deflateSync } from 'zlib';
import { BINARY_HEADER_BYTES, FRAME_FORMAT, HEADER_AT } from '@rotp/stream-views';
import { PACK_LEVEL } from './server.constants';

const packFrame = (raw: Buffer): Buffer => {
  const head = Buffer.from(raw.subarray(0, BINARY_HEADER_BYTES));
  head[HEADER_AT.format] = FRAME_FORMAT.deflate;
  return Buffer.concat([head, deflateSync(raw.subarray(BINARY_HEADER_BYTES), { level: PACK_LEVEL })]);
};

export { packFrame };
