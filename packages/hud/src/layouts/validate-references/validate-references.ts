/* @layer shared-hud @kind logic */
import { isRecord } from '../validate-box';
import { checkReferences } from './check-references';
import { knownNamesOf } from './known-names-of';
import type { Issues } from '../validate-box';

const validateReferences = (layout: Record<string, unknown>, issues: Issues): void => {
  const { menu } = layout;
  const known = knownNamesOf(layout);
  if (isRecord(menu) && typeof menu.start === 'string' && !known.pages.has(menu.start)) {
    issues.push(`layout.menu.start: there is no page called '${menu.start}'`);
  }
  checkReferences(layout, { path: 'layout', issues, known });
};

export { validateReferences };
