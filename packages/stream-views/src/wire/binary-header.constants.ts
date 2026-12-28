/* @layer shared-config @kind constants */
const BINARY_HEADER_BYTES = 24;

const BINARY_KIND = { frame: 1, audio: 2, clean: 3, bare: 4 } as const;

const PICTURE_KINDS: readonly number[] = [BINARY_KIND.frame, BINARY_KIND.clean, BINARY_KIND.bare];

const FRAME_FORMAT = { raw: 0, deflate: 1 } as const;

const AUDIO_FORMAT = { pcm16: 0 } as const;

const AUDIO_SHAPE = { channels: 2, bitsPerSample: 16, bytesPerSampleFrame: 4 } as const;

const HEADER_AT = { kind: 0, format: 1, sequence: 4, width: 8, height: 10, bodyBytes: 12, time: 16 } as const;

const AUDIO_HEADER_AT = { kind: 0, format: 1, sequence: 4, sampleRate: 8, sampleFrames: 12, position: 16 } as const;

const BYTES_PER_PIXEL = 4;

const FEED_PORT_MESSAGE = 'rotp:stream-feed-port';

const FEED_PORT_CHANNEL = 'streamViews:feedPort';

export { AUDIO_FORMAT, AUDIO_HEADER_AT, AUDIO_SHAPE, BINARY_HEADER_BYTES, BINARY_KIND, BYTES_PER_PIXEL, FEED_PORT_CHANNEL, FEED_PORT_MESSAGE, FRAME_FORMAT, HEADER_AT, PICTURE_KINDS };
