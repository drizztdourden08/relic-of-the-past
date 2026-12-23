/* @layer bridge-wasm @kind logic */
const HOOK_PREFIX = '__on';

const silent = (): void => undefined;

const withQuietHooks = <T>(run: () => T): T => {
  const page = window as unknown as Record<string, unknown>;
  const saved = Object.keys(page)
    .filter((key) => key.startsWith(HOOK_PREFIX) && typeof page[key] === 'function')
    .map((key) => [key, page[key]] as const);
  saved.forEach(([key]) => { page[key] = silent; });
  try {
    return run();
  } finally {
    saved.forEach(([key, hook]) => { page[key] = hook; });
  }
};

export { withQuietHooks };
