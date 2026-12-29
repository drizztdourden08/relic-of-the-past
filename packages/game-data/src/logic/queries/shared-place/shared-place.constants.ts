/* @layer shared-game @kind constants */
const UPGRADE_COUNT_BYTES: ReadonlySet<number> = new Set([23, 24]);

const UPGRADE_POND = 'capacity';

const MINIGAME_OF_CHECK: ReadonlyMap<string, string> = new Map([['check-270', 'chest'], ['check-079', 'digging']]);

export { MINIGAME_OF_CHECK, UPGRADE_COUNT_BYTES, UPGRADE_POND };
