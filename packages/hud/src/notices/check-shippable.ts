/* @layer shared-hud @kind logic */
import { validateLayout } from '../layouts/validate-layout';
import { NOTICES_MISSING } from './notices.constants';
import type { HudShipProblem } from '../types/hud-notices';

const problemOf = (message: string): HudShipProblem => {
  const cut = message.indexOf(': ');
  return cut < 0 ? { path: 'layout', reason: message } : { path: message.slice(0, cut), reason: message.slice(cut + 2) };
};

const checkShippable = (layout: unknown): HudShipProblem[] => {
  const { doc, errors } = validateLayout(layout);
  const problems = errors.map(problemOf);
  if (doc && !doc.notices) problems.push({ path: 'notices', reason: NOTICES_MISSING });
  return problems;
};

export { checkShippable };
