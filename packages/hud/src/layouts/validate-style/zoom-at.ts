/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { validateValue } from '../validate-value';
import type { Value } from '../../types/hud-value';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const zoomAt = (value: unknown, path: string, issues: Issues, context: ValueContext): Value | undefined => {
  const zoom = validateValue(value, path, issues, context);
  if (typeof zoom === 'number' && zoom <= 0) issues.push({ path, message: ISSUE.atLeast(0, zoom) });
  return zoom;
};

export { zoomAt };
