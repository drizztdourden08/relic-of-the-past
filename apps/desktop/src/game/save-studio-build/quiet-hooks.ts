/* @layer bridge-wasm @kind logic */
import { HOOK_PREFIX } from './build.constants';

const silent = (): void => undefined;

const hookOf = (key: string): unknown => Reflect.get(window, key);

const withQuietHooks = <T>(run: () => T): T => {
  const saved = Object.keys(window)
    .filter((key) => key.startsWith(HOOK_PREFIX) && typeof hookOf(key) === 'function')
    .map((key) => ({ key, hook: hookOf(key) }));
  saved.forEach(({ key }) => { Reflect.set(window, key, silent); });
  try {
    return run();
  } finally {
    saved.forEach(({ key, hook }) => { Reflect.set(window, key, hook); });
  }
};

export { withQuietHooks };
