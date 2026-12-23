/* @layer shared-hud @kind logic */
import { withParts } from '../engine/with-parts';
import { validateLayout } from '../layouts/validate-layout';
import { menuProblemsOf } from './menu-problems-of';
import { problemPlace } from './problem-place';
import { untitledNotices } from './untitled-notices';
import type { HudLayout } from '../types/hud-layout';
import type { HudShipProblem } from './shipping.type';

const REASON_MARK = ': ';

const brokenIn = (layout: unknown, errors: readonly string[]): HudShipProblem[] => {
  const places = new Map(errors.map((error) => {
    const cut = error.indexOf(REASON_MARK);
    const place = problemPlace(layout, cut < 0 ? '' : error.slice(0, cut));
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
