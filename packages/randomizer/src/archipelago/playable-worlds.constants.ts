/* @layer shared-game @kind constants */
import { AP_WORLD_VERSION } from './ap-game';

const OLDER_WORLDS_THAT_PLAY_THE_SAME: readonly string[] = ['0.29.0', '0.28.0'];

const PLAYABLE_WORLDS: ReadonlySet<string> = new Set([AP_WORLD_VERSION, ...OLDER_WORLDS_THAT_PLAY_THE_SAME]);

export { PLAYABLE_WORLDS };
