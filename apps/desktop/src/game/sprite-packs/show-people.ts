/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule, PersonCells } from '@rotp/game-core';
import { peopleShown } from './people-shown';
import { pushPendingGameSprites } from './push-pending-game-sprites';

const showPeople = (module: EmscriptenModule, people: readonly PersonCells[], key: string): void => {
  Object.assign(peopleShown, { people, key });
  pushPendingGameSprites(module);
};

export { showPeople };
