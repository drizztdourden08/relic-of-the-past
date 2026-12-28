/* @layer bridge-wasm @kind logic */
import { devTeleport, statusSet, teleportTo } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { CHEAT_GATE_BITS, CHEAT_GATE_WORD, ITEM_PREVIEW_SCREEN, ITEM_PREVIEW_STAGE, SETTLE_FRAMES } from './sprite-preview.constants';
import type { PreviewReach } from './sprite-preview.type';

const holdItem = (module: EmscriptenModule, { cast }: SpriteTargetRecord): PreviewReach | null => {
  statusSet(module, 'stage', ITEM_PREVIEW_STAGE, true);
  if (!teleportTo(module, { screen: ITEM_PREVIEW_SCREEN, reload: true }).ok) return null;
  module.ccall('WasmSetGateWord', null, ['number', 'number'], [CHEAT_GATE_WORD, CHEAT_GATE_BITS]);
  devTeleport.runFrames(module, SETTLE_FRAMES);
  const held = cast.find((member) => member.by === 'item');
  if (held) module.ccall('WasmCheatGiveItem', null, ['number'], [held.receiptId]);
  return { screen: ITEM_PREVIEW_SCREEN, found: held !== undefined };
};

export { holdItem };
