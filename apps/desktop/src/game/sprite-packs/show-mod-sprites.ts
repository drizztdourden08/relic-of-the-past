/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '@rotp/game-core';
import { modSpritesShown } from './mod-sprites-shown';
import { pushPendingGameSprites } from './push-pending-game-sprites';
import type { ModSprites } from './sprite-packs.type';

const showModSprites = (module: EmscriptenModule, sprites: ModSprites): void => {
  modSpritesShown.current = sprites;
  pushPendingGameSprites(module);
};

export { showModSprites };
