/* @layer bridge-wasm @kind logic */
import { applyRoomPatches, applySpriteTable } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { SPRITE_GATE_BITS, SPRITE_GATE_WORD } from './sprite-preview.constants';
import type { PreviewSprites } from './sprite-preview.type';

const showPreviewSprites = (module: EmscriptenModule, { table, patches }: PreviewSprites): void => {
  module.ccall('WasmSetGateWord', null, ['number', 'number'], [SPRITE_GATE_WORD, SPRITE_GATE_BITS]);
  const problems = [applySpriteTable(module, table), applyRoomPatches(module, patches)].filter((problem) => problem !== null);
  problems.forEach((problem) => { log.error(`[SpritePacks] The preview could not show the pack: ${problem}`); });
};

export { showPreviewSprites };
