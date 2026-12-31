/* @layer packages @kind constants */
const MIB = 1024 * 1024;

const MOD_APP_LIMITS = { noticeEveryMs: 2_000, noticeLetters: 200, hudTextLetters: 200, logLetters: 1_000, storeBytes: 50 * MIB, silentAfterMs: 10_000 } as const;

const MOD_NET_LIMITS = { requestBytes: 5 * MIB, responseBytes: 20 * MIB, answerMs: 30_000, redirects: 5, atOnce: 6 } as const;

const MOD_NET_METHODS: ReadonlySet<string> = new Set(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE']);

const MOD_NET_KEPT_HEADERS: ReadonlySet<string> = new Set([
  'cookie', 'host', 'connection', 'content-length', 'transfer-encoding', 'upgrade', 'user-agent', 'origin', 'referer',
]);

export { MOD_APP_LIMITS, MOD_NET_KEPT_HEADERS, MOD_NET_LIMITS, MOD_NET_METHODS };
