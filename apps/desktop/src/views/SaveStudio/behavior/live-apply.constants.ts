/* @layer renderer-components @kind constants */
import type { ByteWrite } from '@rotp/game-core';
import type { LiveRead } from './live-apply.type';

const LIVE_IDLE: LiveRead = { offer: 'idle', key: null, block: null };

const LIVE_RECHECK_MS = 2000;

const LIVE_KEY_SUFFIX = ':live';

const NO_GROUPS: ReadonlyArray<readonly ByteWrite[]> = [];

export { LIVE_IDLE, LIVE_KEY_SUFFIX, LIVE_RECHECK_MS, NO_GROUPS };
