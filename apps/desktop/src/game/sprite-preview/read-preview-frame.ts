/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { CHANNELS, SOLID } from './sprite-preview.constants';
import type { PreviewFrame } from './sprite-preview.type';

const numberFrom = (module: EmscriptenModule, name: string): number => module.ccall(name, 'number', [], []);

const readPreviewFrame = (module: EmscriptenModule): PreviewFrame | null => {
  const from = module.ccall('WasmDevDumpFrame', 'number', ['number'], [0]);
  if (from === 0) return null;
  const width = numberFrom(module, 'WasmDevDumpFrameWidth');
  const height = numberFrom(module, 'WasmDevDumpFrameHeight');
  const rgba = new Uint8ClampedArray(width * height * CHANNELS);
  const drawn = module.HEAPU8.subarray(from, from + rgba.length);
  for (let at = 0; at < rgba.length; at += CHANNELS) {
    rgba[at] = drawn[at + 2] ?? 0;
    rgba[at + 1] = drawn[at + 1] ?? 0;
    rgba[at + 2] = drawn[at] ?? 0;
    rgba[at + 3] = SOLID;
  }
  return { width, height, rgba };
};

export { readPreviewFrame };
