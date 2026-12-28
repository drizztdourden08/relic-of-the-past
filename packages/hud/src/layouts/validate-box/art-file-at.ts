/* @layer shared-hud @kind logic */
import { HUD_ART } from '../../data/art';
import { ISSUE } from '../issue-texts';
import type { Issues } from '../issue-texts';

const artFileAt = (value: unknown, path: string, issues: Issues): string | undefined => {
  if (typeof value === 'string' && HUD_ART[value]) return value;
  issues.push({ path, message: ISSUE.noPicture(String(value)) });
  return undefined;
};

export { artFileAt };
