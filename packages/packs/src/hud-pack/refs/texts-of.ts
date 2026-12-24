/* @layer shared-storage @kind logic */
import { HudPackError } from '../problem/hud-pack-error';
import { MAX_LAYOUT_DEPTH } from './layout-refs.constants';
import type { LayoutText } from './layout-refs.type';

const textsOf = (value: unknown, key = '', depth = 0): LayoutText[] => {
  if (typeof value === 'string') return [{ key, value }];
  if (typeof value !== 'object' || value === null) return [];
  if (depth > MAX_LAYOUT_DEPTH) throw new HudPackError('bad-layout');
  if (Array.isArray(value)) return value.flatMap((item) => textsOf(item, key, depth + 1));
  return Object.entries(value).flatMap(([name, item]) => textsOf(item, name, depth + 1));
};

export { textsOf };
