/* @layer shared-hud @kind logic */
import { withParts } from '../engine/with-parts';
import { validateLayout } from '../layouts/validate-layout';
import { menuProblemsOf } from './menu-problems-of';
import { MENU_MISSING, NOTICES_MISSING } from './shipping.constants';
import type { HudLayout } from '../types/hud-layout';
import type { HudShipProblem } from '../types/hud-notices';

const problemOf = (message: string): HudShipProblem => {
  const cut = message.indexOf(': ');
  return cut < 0 ? { path: 'layout', reason: message } : { path: message.slice(0, cut), reason: message.slice(cut + 2) };
};

const missingIn = ({ notices, menu }: HudLayout): HudShipProblem[] => [
  ...(notices ? [] : [{ path: 'notices', reason: NOTICES_MISSING }]),
  ...(menu ? menuProblemsOf(menu) : [{ path: 'menu', reason: MENU_MISSING }]),
];

const checkShippable = (layout: unknown): HudShipProblem[] => {
  const { doc, errors } = validateLayout(layout);
  return [...errors.map(problemOf), ...(doc ? missingIn(withParts(doc)) : [])];
};

export { checkShippable };
