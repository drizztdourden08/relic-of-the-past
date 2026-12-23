/* @layer shared-hud @kind logic */
import type { HudField } from '../../schema';
import type { FieldSite } from './validate-fields.type';

const checkRange = (value: unknown, { min, max }: HudField, { path, ctx }: FieldSite): void => {
  if (typeof value !== 'number') return;
  if (min !== undefined && value < min) ctx.issues.push(`${path}: expected ${min} or more, got ${value}`);
  if (max !== undefined && value > max) ctx.issues.push(`${path}: expected ${max} or less, got ${value}`);
};

export { checkRange };
