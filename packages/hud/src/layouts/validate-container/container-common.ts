/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord } from '../validate-box';
import { readFields } from '../validate-fields';
import { validateValue } from '../validate-value';
import type { HudContainer, HudGap, HudGuide } from '../../types/hud-node';
import type { Value } from '../../types/hud-value';
import type { HudField } from '../../schema';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';
import type { NodeContext } from './validate-container.type';

const gapAxisAt = (value: unknown, path: string, issues: Issues, context: ValueContext): Value | undefined => {
  if (value === undefined) return undefined;
  const resolved = validateValue(value, path, issues, context);
  if (typeof resolved === 'number' && resolved < 0) {
    issues.push({ path, message: ISSUE.noNegativeGap() });
  }
  return resolved;
};

const gapAt = (value: unknown, path: string, issues: Issues, context: ValueContext): HudGap | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ x?, y? }') }); return undefined; }
  checkKeys(value, ['x', 'y'], path, issues);
  const x = gapAxisAt(value.x, `${path}.x`, issues, context);
  const y = gapAxisAt(value.y, `${path}.y`, issues, context);
  return { ...(x !== undefined ? { x } : {}), ...(y !== undefined ? { y } : {}) };
};

const guideAt = (value: unknown, path: string, issues: Issues): HudGuide | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ show, color }') }); return undefined; }
  checkKeys(value, ['show', 'color'], path, issues);
  if (typeof value.show !== 'boolean') {
    issues.push({ path: `${path}.show`, message: ISSUE.trueFalse() });
    return undefined;
  }
  if (typeof value.color !== 'string' || !value.color.trim()) {
    issues.push({ path: `${path}.color`, message: ISSUE.text('colour') });
    return undefined;
  }
  return { show: value.show, color: value.color };
};

const containerCommon = (
  value: Record<string, unknown>, path: string, ctx: NodeContext, fields: readonly HudField[],
): Pick<HudContainer, 'gap' | 'guide' | 'scroll'> => {
  const { issues, context } = ctx;
  const gap = gapAt(value.gap, `${path}.gap`, issues, context);
  const guide = guideAt(value.guide, `${path}.guide`, issues);
  return {
    ...(gap && Object.keys(gap).length ? { gap } : {}),
    ...(guide ? { guide } : {}),
    ...readFields<Pick<HudContainer, 'scroll'>>(value, fields, { path, ctx }),
  };
};

export { containerCommon };
