/* @layer renderer-components @kind constants */
import type { ByteWrite } from '@rotp/game-core';
import type { LiveRead } from './live-apply.type';

const LIVE_IDLE: LiveRead = { offer: 'idle', key: null, block: null };

const LIVE_RECHECK_MS = 2000;

/** Marks the draft of the file in play, so it never shares a session with the draft read from disk. */
const LIVE_KEY_SUFFIX = ':live';

const NO_WRITES: readonly ByteWrite[] = [];

export { LIVE_IDLE, LIVE_KEY_SUFFIX, LIVE_RECHECK_MS, NO_WRITES };
