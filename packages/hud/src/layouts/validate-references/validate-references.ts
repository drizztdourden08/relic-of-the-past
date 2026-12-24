/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { isRecord } from '../validate-box';
import { checkReferences } from './check-references';
import { knownNamesOf } from './known-names-of';
import type { Issues } from '../validate-box';

const validateReferences = (layout: Record<string, unknown>, issues: Issues): void => {
  const { menu } = layout;
  const known = knownNamesOf(layout);
  if (isRecord(menu) && typeof menu.start === 'string' && !known.pages.has(menu.start)) {
    issues.push({ path: 'layout.menu.start', message: ISSUE.noPage(menu.start) });
  }
  checkReferences(layout, { path: 'layout', issues, known });
};

export { validateReferences };
