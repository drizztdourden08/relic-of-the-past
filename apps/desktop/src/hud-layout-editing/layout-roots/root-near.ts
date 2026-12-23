/* @layer renderer-components @kind logic */
import { ROOT_SUFFIX, SCREEN_KEY } from './layout-roots.constants';
import { valueAt } from './value-at';
import type { HudLayout } from '@rotp/hud';
import type { LayoutRoot } from './layout-roots.type';

const ownerKey = (key: string): string => (key.endsWith(ROOT_SUFFIX) ? key.slice(0, -ROOT_SUFFIX.length) : key);

const rootNear = (
  layout: HudLayout, roots: readonly LayoutRoot[], picked: string,
): { key: string; picked: string } => {
  if (roots.some((root) => root.key === picked)) return { key: picked, picked };
  const owner = ownerKey(picked);
  if (valueAt(layout, owner.split('.')) === undefined) return { key: SCREEN_KEY, picked: SCREEN_KEY };
  return { key: roots.find((root) => root.key.startsWith(`${owner}.`))?.key ?? SCREEN_KEY, picked };
};

export { rootNear };
