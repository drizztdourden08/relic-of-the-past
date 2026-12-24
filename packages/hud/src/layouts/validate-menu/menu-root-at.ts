/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { validateRoot } from '../validate-root';
import type { HudContainer } from '../../types/hud-node';
import type { IssueBox } from '../issue-texts';
import type { FieldSite } from '../validate-fields';

const menuRootAt = (value: unknown, box: IssueBox, { path, ctx }: FieldSite): HudContainer | null => {
  const { issues, seen, context } = ctx;
  if (value !== undefined) return validateRoot(value, { path, box, locked: [], issues, seen, context, menu: true });
  issues.push({ path, message: ISSUE.missing() });
  return null;
};

export { menuRootAt };
