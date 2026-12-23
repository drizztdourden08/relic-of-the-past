/* @layer renderer-components @kind logic */
import type { RootPath } from './layout-roots.type';

const withValueAt = (source: unknown, path: RootPath, value: unknown): unknown => {
  const [head, ...rest] = path;
  if (head === undefined) return value;
  if (typeof source !== 'object' || source === null) return source;
  if (Array.isArray(source)) {
    return source.map((entry: unknown, at) => (at === head ? withValueAt(entry, rest, value) : entry));
  }
  return { ...source, [head]: withValueAt(Reflect.get(source, head), rest, value) };
};

export { withValueAt };
