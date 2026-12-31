/* @layer bridge-wasm @kind logic */
import { applyRoomPatches, applySpriteTable, withPeople } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';
import { log } from '../../log-bus';
import { peopleShown } from './people-shown';
import { pushedKey } from './pushed-key';
import type { GameSprites } from './sprite-packs.type';

const pushGameSprites = (module: EmscriptenModule, { key, table, patches }: GameSprites): void => {
  const { people, key: peopleKey } = peopleShown, whole = `${key}${peopleKey}`;
  if (pushedKey.of(module) === whole) return;
  const tableProblem = applySpriteTable(module, withPeople(table, people));
  if (tableProblem !== null) log.error(`[SpritePacks] The core refused the sprites: ${tableProblem}`);
  const patchProblem = applyRoomPatches(module, patches);
  if (patchProblem !== null) log.error(`[SpritePacks] The core refused the room changes: ${patchProblem}`);
  pushedKey.set(module, whole);
};

export { pushGameSprites };
