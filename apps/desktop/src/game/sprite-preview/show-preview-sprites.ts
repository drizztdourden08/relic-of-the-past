/* @layer bridge-wasm @kind logic */
import { applyRoomPatches, applySpriteTable } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { SPRITE_GATE_BITS, SPRITE_GATE_WORD } from './sprite-preview.constants';
import type { PreviewSprites } from './sprite-preview.type';

const showPreviewSprites = (module: EmscriptenModule, { table, patches }: PreviewSprites): string | null => {
  module.ccall('WasmSetGateWord', null, ['number', 'number'], [SPRITE_GATE_WORD, SPRITE_GATE_BITS]);
  return applySpriteTable(module, table) ?? applyRoomPatches(module, patches);
};

export { showPreviewSprites };
