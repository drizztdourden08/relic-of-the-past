/* @layer bridge-wasm @kind constants */
import type { CheatCategory } from '@rotp/game-core';
import type { LiveStatus, WriteCategory } from './live.type';

const CHEAT_CATEGORIES: readonly CheatCategory[] = ['collision', 'items', 'stats', 'combat'];

const WRITE_CATEGORIES: readonly WriteCategory[] = ['items', 'stats'];

const STAT_FIELD_ID = /^(?:item\.bombs|item\.bottle(?:-index|\.\d+)|dungeon\.\d+\.small-keys|hook\.wallet-ladder|hook\.empty-rung\.\d+)$/;

const FILE_IN_PLAY_OFFSET = 0x1ffe;

const HUD_RETRY_MS = 500;

const NO_GAME: LiveStatus = { state: 'no-game', profileId: null, slot: null };

export { CHEAT_CATEGORIES, FILE_IN_PLAY_OFFSET, HUD_RETRY_MS, NO_GAME, STAT_FIELD_ID, WRITE_CATEGORIES };
