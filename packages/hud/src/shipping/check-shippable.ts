/* @layer shared-hud @kind logic */
import { withParts } from '../engine/with-parts';
import { validateLayout } from '../layouts/validate-layout';
import { menuProblemsOf } from './menu-problems-of';
import { problemPlace } from './problem-place';
import { untitledNotices } from './untitled-notices';
import type { Issues } from '../layouts/issue-texts';
import type { HudLayout } from '../types/hud-layout';
import type { HudShipProblem } from './shipping.type';

const brokenIn = (layout: unknown, errors: Issues): HudShipProblem[] => {
  const places = new Map(errors.map(({ path }) => {
    const place = problemPlace(layout, path);
    return [JSON.stringify(place), place];
  }));
  return [...places.values()].map((place) => ({ code: 'broken', ...place }));
};

const missingIn = ({ notices, menu }: HudLayout): HudShipProblem[] => [
  ...(notices ? untitledNotices(notices) : [{ code: 'notices-missing' } as const]),
  ...(menu ? menuProblemsOf(menu) : [{ code: 'menu-missing' } as const]),
];

const checkShippable = (layout: unknown): HudShipProblem[] => {
  const { doc, errors } = validateLayout(layout);
  return [...brokenIn(layout, errors), ...(doc ? missingIn(withParts(doc)) : [])];
};

export { checkShippable };
