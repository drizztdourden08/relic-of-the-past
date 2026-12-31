/* @layer bridge-wasm @kind store */
import type { PersonCells } from '@rotp/game-core';

const peopleShown: { people: readonly PersonCells[]; key: string } = { people: [], key: '' };

export { peopleShown };
