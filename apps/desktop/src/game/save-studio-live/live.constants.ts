/* @layer bridge-wasm @kind constants */
import type { CheatCategory } from '@rotp/game-core';
import type { LiveStatus } from './live.type';

/** The cheat gate is open when cheats are on with at least one of their categories, as for the cheat console. */
const CHEAT_CATEGORIES: readonly CheatCategory[] = ['collision', 'items', 'stats', 'combat'];

/** Where the battery image keeps the file in play: twice the file's number, counted from one. */
const FILE_IN_PLAY_OFFSET = 0x1ffe;

const NO_GAME: LiveStatus = { state: 'no-game', profileId: null, slot: null };

export { CHEAT_CATEGORIES, FILE_IN_PLAY_OFFSET, NO_GAME };
