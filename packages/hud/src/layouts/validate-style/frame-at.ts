/* @layer shared-hud @kind logic */
import { HUD_FRAMES, HUD_TABLES, choiceValues, fieldNames } from '../../schema';
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, oneOf, reportMissing } from '../validate-box';
import { validateValue } from '../validate-value';
import type { HudFrame } from '../../types/hud-style';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const FRAMES = choiceValues(HUD_FRAMES);

const frameAt = (value: unknown, path: string, issues: Issues, context: ValueContext): HudFrame | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ art, size? }') }); return undefined; }
  checkKeys(value, fieldNames(HUD_TABLES.frame), path, issues);
  const art = oneOf(value.art, FRAMES, `${path}.art`, issues);
  const size = validateValue(value.size, `${path}.size`, issues, context);
  if (typeof size === 'number' && size < 0) issues.push({ path: `${path}.size`, message: ISSUE.atLeast(0, size) });
  if (!art) return reportMissing(value.art, { path: `${path}.art`, message: ISSUE.oneOf(FRAMES) }, issues);
  return { art, ...(size !== undefined ? { size } : {}) };
};

export { frameAt };
