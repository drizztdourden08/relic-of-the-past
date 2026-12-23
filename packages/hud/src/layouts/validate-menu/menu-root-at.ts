/* @layer shared-hud @kind logic */
import { validateRoot } from '../validate-root';
import type { HudContainer } from '../../types/hud-node';
import type { FieldSite } from '../validate-fields';

const menuRootAt = (value: unknown, box: string, { path, ctx }: FieldSite): HudContainer | null => {
  const { issues, seen, context } = ctx;
  if (value !== undefined) return validateRoot(value, { path, box, locked: [], issues, seen, context, menu: true });
  issues.push(`${path}: this is needed`);
  return null;
};

export { menuRootAt };
