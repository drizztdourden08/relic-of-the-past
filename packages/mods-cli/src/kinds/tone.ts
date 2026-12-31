/* @layer packages @kind logic */
const RATE = 22_050;
const SECONDS = 2;
const HERTZ = 220;
const LOUDNESS = 6_000;
const HEADER_BYTES = 44;

const tone = (): Uint8Array => {
  const count = RATE * SECONDS;
  const bytes = new Uint8Array(HEADER_BYTES + count * 2);
  const view = new DataView(bytes.buffer);
  const word = (at: number, text: string): void => { bytes.set(new TextEncoder().encode(text), at); };
  word(0, 'RIFF');
  view.setUint32(4, bytes.length - 8, true);
  word(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RATE, true);
  view.setUint32(28, RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  word(36, 'data');
  view.setUint32(40, count * 2, true);
  for (let at = 0; at < count; at += 1) {
    const along = at * HERTZ % RATE / RATE;
    view.setInt16(HEADER_BYTES + at * 2, Math.round(LOUDNESS * (4 * Math.abs(along - 0.5) - 1)), true);
  }
  return bytes;
};

export { tone };
