/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { validateRoot } from './validate-root';
import { OPTIONAL_ROOTS } from './layout-roots-at.constants';
import { SCREEN_LOCKED } from './validate-layout.constants';
import type { OptionalRoot } from './layout-roots-at.type';
import type { Issues } from './validate-box';
import type { LayoutRoots } from './validate-layout.type';

const layoutRootsAt = (value: Record<string, unknown>, issues: Issues): LayoutRoots => {
  const seen = new Set<string>();
  const screen = value.screen === undefined
    ? null
    : validateRoot(value.screen, { path: 'layout.screen', locked: SCREEN_LOCKED, box: 'screen', issues, seen });
  if (value.screen === undefined) issues.push({ path: 'layout.screen', message: ISSUE.screenNeeded() });
  const others = (Object.keys(OPTIONAL_ROOTS) as OptionalRoot[]).flatMap((key) => {
    const root = value[key] === undefined ? null : OPTIONAL_ROOTS[key](value[key], issues, seen);
    return root ? [[key, root] as const] : [];
  });
  return { screen, ...Object.fromEntries(others) };
};

export { layoutRootsAt };
