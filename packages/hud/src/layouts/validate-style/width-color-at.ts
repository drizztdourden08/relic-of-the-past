/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord } from '../validate-box';
import { validateValue } from '../validate-value';
import { paintAt } from './paint-at';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';
import type { Paint, Value } from '../../types/hud-value';

const widthColorAt = (
  value: unknown, path: string, issues: Issues, context: ValueContext = {},
): { width: Value; color: Paint } | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ width, color }') }); return undefined; }
  checkKeys(value, ['width', 'color'], path, issues);
  const width = validateValue(value.width, `${path}.width`, issues, context);
  const color = paintAt(value.color, `${path}.color`, issues, { required: true, context });
  if (width === undefined || color === undefined) return undefined;
  return { width, color };
};

export { widthColorAt };
