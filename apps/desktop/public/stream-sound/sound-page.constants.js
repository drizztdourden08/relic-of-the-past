/* @layer renderer-app @kind constants */
const HEADER_BYTES = 24;

const AUDIO_KIND = 2;

const HEADER_AT = { kind: 0, format: 1, sampleRate: 8, sampleFrames: 12, time: 16 };

const BYTES_PER_SAMPLE_FRAME = 4;

const FEED_PATH = '/feed/sound';

const KEY_PARAM = 'key';

const PLAYER_PROCESSOR = 'rotp-stream-player';

const PLAYER_WORKLET_PATH = '/stream-sound/player-worklet.js';

const FEED_WORKER_PATH = '/stream-sound/feed-worker.js';

const TARGET_MS = { local: 80, network: 140 };

const RETRY_MS = { first: 500, most: 5000 };

const MS_PER_SECOND = 1000;

export {
  AUDIO_KIND, BYTES_PER_SAMPLE_FRAME, FEED_PATH, FEED_WORKER_PATH, HEADER_AT, HEADER_BYTES, KEY_PARAM, MS_PER_SECOND, PLAYER_PROCESSOR,
  PLAYER_WORKLET_PATH, RETRY_MS, TARGET_MS,
};
