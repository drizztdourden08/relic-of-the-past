/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import type { HudField } from '../../schema';
import type { FieldSite } from './validate-fields.type';

const checkRange = (value: unknown, { min, max }: HudField, { path, ctx }: FieldSite): void => {
  if (typeof value !== 'number') return;
  if (min !== undefined && value < min) ctx.issues.push({ path, message: ISSUE.atLeast(min, value) });
  if (max !== undefined && value > max) ctx.issues.push({ path, message: ISSUE.atMost(max, value) });
};

export { checkRange };
