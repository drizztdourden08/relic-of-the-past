/* @layer bridge-wasm @kind constants */
import type { CheatCategory } from '@rotp/game-core';
import type { LiveStatus } from './live.type';

const CHEAT_CATEGORIES: readonly CheatCategory[] = ['collision', 'items', 'stats', 'combat'];

const FILE_IN_PLAY_OFFSET = 0x1ffe;

const HUD_RETRY_MS = 500;

const NO_GAME: LiveStatus = { state: 'no-game', profileId: null, slot: null };

export { CHEAT_CATEGORIES, FILE_IN_PLAY_OFFSET, HUD_RETRY_MS, NO_GAME };
