/* @layer electron-main @kind constants */
const MIB = 1024 * 1024;
const REQUEST_BYTES = 5 * MIB;
const RESPONSE_BYTES = 20 * MIB;
const ANSWER_MS = 30_000;
const REDIRECTS = 5;
const AT_ONCE = 6;
const METHODS: ReadonlySet<string> = new Set(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE']);
const KEPT_HEADERS: ReadonlySet<string> = new Set([
  'cookie', 'host', 'connection', 'content-length', 'transfer-encoding', 'upgrade', 'user-agent', 'origin', 'referer',
]);

export { ANSWER_MS, AT_ONCE, KEPT_HEADERS, METHODS, REDIRECTS, REQUEST_BYTES, RESPONSE_BYTES };
