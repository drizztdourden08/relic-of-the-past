/* @layer bridge-wasm @kind logic */
import { applyRoomPatches, applySpriteTable, withItems, withPeople } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { modSpritesShown } from './mod-sprites-shown';
import { pushedKey } from './pushed-key';
import type { GameSprites } from './sprite-packs.type';

const pushGameSprites = (module: EmscriptenModule, { key, table, patches }: GameSprites): void => {
  const { people, items, key: modKey } = modSpritesShown.current, whole = `${key}${modKey}`;
  if (pushedKey.of(module) === whole) return;
  const tableProblem = applySpriteTable(module, withItems(withPeople(table, people), items));
  if (tableProblem !== null) log.error(`[SpritePacks] The core refused the sprites: ${tableProblem}`);
  const patchProblem = applyRoomPatches(module, patches);
  if (patchProblem !== null) log.error(`[SpritePacks] The core refused the room changes: ${patchProblem}`);
  pushedKey.set(module, whole);
};

export { pushGameSprites };
