/* @layer bridge-wasm @kind logic */
const HOOK_PREFIX = '__on';

const silent = (): void => undefined;

/**
 * Runs `run` with every core-to-page callback of the window replaced by a no-op, then puts
 * them back. Every core of the page reports sounds, music, haptics and received items through
 * the same window callbacks, so a second core that runs frames would play into the session of
 * the running game. `run` is synchronous: no frame of the running game falls inside it.
 */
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
