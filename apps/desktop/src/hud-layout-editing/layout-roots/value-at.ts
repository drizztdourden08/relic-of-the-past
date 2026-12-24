/* @layer renderer-components @kind logic */
import type { RootPath } from './layout-roots.type';

const step = (at: unknown, key: string | number): unknown =>
  (typeof at === 'object' && at !== null ? Reflect.get(at, key) : undefined);

const valueAt = (source: unknown, path: RootPath): unknown => path.reduce(step, source);

export { valueAt };
