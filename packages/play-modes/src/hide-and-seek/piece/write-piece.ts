/* @layer package @kind logic */
import { fewColours } from './few-colours';
import { passThrough } from './pass-through';
import type { PieceRequestToWrite } from './piece-code.type';
import { COLOUR_BYTES, PIECE_HEAD_BYTES, PIXEL_BYTES, RED_AT, SQUEEZE } from './piece-code.constants';

const coloursOf = ({ picture: { data, pitch }, cut }: PieceRequestToWrite): Uint32Array => {
  const colours = new Uint32Array(cut.width * cut.height);
  for (let row = 0; row < cut.height; row += 1) {
    const from = (cut.y + row) * pitch + cut.x * PIXEL_BYTES;
    for (let column = 0; column < cut.width; column += 1) {
      const at = from + column * PIXEL_BYTES;
      colours[row * cut.width + column] = ((data[at + RED_AT] ?? 0) << 16) | ((data[at + 1] ?? 0) << 8) | (data[at] ?? 0);
    }
  }
  return colours;
};

const writePiece = async (request: PieceRequestToWrite): Promise<Uint8Array<ArrayBuffer>> => {
  const { cut: { width, height }, round, step } = request;
  const { palette, marks } = fewColours(coloursOf(request));
  const plain = new Uint8Array(palette.length * COLOUR_BYTES + marks.length);
  for (const [at, colour] of palette.entries()) plain.set([colour >> 16, (colour >> 8) & 0xff, colour & 0xff], at * COLOUR_BYTES);
  plain.set(marks, palette.length * COLOUR_BYTES);
  const body = await passThrough(plain, new CompressionStream(SQUEEZE), Infinity);
  const bytes = new Uint8Array(PIECE_HEAD_BYTES + body.length);
  const view = new DataView(bytes.buffer);
  view.setUint8(0, round & 0xff);
  view.setUint8(1, step);
  view.setUint16(2, width, true);
  view.setUint16(4, height, true);
  view.setUint16(6, palette.length, true);
  bytes.set(body, PIECE_HEAD_BYTES);
  return bytes;
};

export { writePiece };
