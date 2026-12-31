/* @layer packages @kind constants */
const MIB = 1024 * 1024;

const RMOD_EXTENSION = 'rmod';
const RMOD_LIMITS = { bytes: 50 * MIB, unpackedBytes: 200 * MIB, files: 4_000 } as const;
const ZIP_MARK = [0x50, 0x4b, 0x03, 0x04] as const;

const FILE_NAME_RE = /^(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*\/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\.([a-z0-9]+)$/;
const FILE_ENDINGS: ReadonlySet<string> = new Set([
  'js', 'json', 'wasm', 'css', 'svg', 'png', 'jpg', 'jpeg', 'webp', 'gif', 'ogg', 'opus', 'mp3', 'wav', 'pcm', 'woff2', 'txt', 'md',
  'ts', 'tsx', 'rspr', 'msul', 'rnames', 'rhud', 'rlang', 'rsp',
]);

export { FILE_ENDINGS, FILE_NAME_RE, RMOD_EXTENSION, RMOD_LIMITS, ZIP_MARK };
