/* @layer bridge-wasm @kind logic */
import { applyRoomPatches, applySpriteTable } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { pushedKey } from './pushed-key';
import type { GameSprites } from './sprite-packs.type';

const pushGameSprites = (module: EmscriptenModule, { key, table, patches }: GameSprites): void => {
  if (pushedKey.of(module) === key) return;
  const tableProblem = applySpriteTable(module, table);
  if (tableProblem !== null) log.error(`[SpritePacks] The core refused the sprites: ${tableProblem}`);
  const patchProblem = applyRoomPatches(module, patches);
  if (patchProblem !== null) log.error(`[SpritePacks] The core refused the room changes: ${patchProblem}`);
  pushedKey.set(module, key);
};

export { pushGameSprites };
