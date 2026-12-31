/* @layer bridge-wasm @kind logic */
import type { SecondCore } from '../second-core';
import { HEADER } from './live-source.constants';
import { FIGURE_WORDS, LIGHT_PIXEL, PIXEL } from './places.constants';
import type { Rect } from './places.type';
import type { ShownSource, SourceLight } from './shown-source.type';

const wordsAt = (bytes: Uint8Array, at: number, count: number): Int32Array => new Int32Array(bytes.buffer, bytes.byteOffset + at, count);

const entriesAt = (core: SecondCore, bytes: Uint8Array): number => {
  const frame = core.call('WasmLightSceneEntries');
  return frame === 0 ? 0 : wordsAt(bytes, frame, 1)[0] ?? 0;
};

const lightOf = (core: SecondCore, bytes: Uint8Array, size: number): SourceLight | null => {
  const frame = core.call('WasmLightSceneFrame');
  if (frame === 0) return null;
  const header = wordsAt(bytes, frame, HEADER.words), mask = header[HEADER.mask] ?? 0, entries = entriesAt(core, bytes);
  if (mask === 0) return null;
  return {
    mask: bytes.subarray(mask, mask + size),
    entries: entries === 0 ? null : bytes.subarray(entries, entries + size),
    figures: new Int16Array(bytes.buffer, bytes.byteOffset + (header[HEADER.figures] ?? 0), (header[HEADER.figureCount] ?? 0) * FIGURE_WORDS),
  };
};

const liveSource = (core: SecondCore, at: number, rect: Rect): ShownSource => {
  const bytes = core.bytes(), size = rect.width * rect.height;
  return { rect, pixels: bytes.subarray(at, at + size * PIXEL), light: lightOf(core, bytes, size * LIGHT_PIXEL) };
};

export { liveSource };
