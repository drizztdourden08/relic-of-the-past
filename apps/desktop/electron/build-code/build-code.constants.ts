/* @layer electron-main @kind constants */
const KEPT_LISTS_FILE = ['config', 'official-builds.json'] as const;

const LIST_TIMEOUT_MS = 10_000;

export { KEPT_LISTS_FILE, LIST_TIMEOUT_MS };
