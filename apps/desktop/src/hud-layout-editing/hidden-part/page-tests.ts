/* @layer renderer-components @kind logic */
import type { HudLayout, HudPage } from '@rotp/hud';
import { MENU_ROOT, pageTrail } from '../menu-preview';
import type { GateTest } from './hidden-part.type';

const testsAlong = (pages: readonly HudPage[], [at, ...deeper]: readonly number[]): readonly GateTest[] => {
  const page = at === undefined ? undefined : pages[at];
  if (!page) return [];
  const own = page.when === undefined ? [] : [{ expr: page.when, wants: true }];
  return [...own, ...testsAlong(page.pages ?? [], deeper)];
};

const pageTests = ({ menu }: HudLayout, key: string): readonly GateTest[] =>
  (key.startsWith(MENU_ROOT) ? testsAlong(menu?.pages ?? [], pageTrail(key)) : []);

export { pageTests };
