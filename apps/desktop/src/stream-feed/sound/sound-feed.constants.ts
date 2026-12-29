/* @layer renderer-lib @kind constants */
const TAP_PROCESSOR = 'rotp-stream-tap';

const TAP_WORKLET_FILE = 'stream-sound/tap-worklet.js';

const TAP_CHUNK_FRAMES = 256;

const TARGET_RETRY_MS = 500;

const GAME_SOUND_LAG = { buffers: 2.5, queueMs: 55 } as const;

const MS_PER_SECOND = 1000;

export { GAME_SOUND_LAG, MS_PER_SECOND, TAP_CHUNK_FRAMES, TAP_PROCESSOR, TAP_WORKLET_FILE, TARGET_RETRY_MS };
