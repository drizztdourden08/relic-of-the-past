/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { checkKeys, isRecord, nonEmptyText, numberAt } from './validate-box';
import { validateValue } from './validate-value';
import { OUTLINE_KEYS, OUTLINE_STEP_KEYS } from './validate-shape-node.constants';
import type { Issues, ValueSite } from './validate-box';
import type { HudShapeOutline, HudShapeOutlineStep } from '../types/hud-shape';

const stepAt = (value: unknown, path: string, issues: Issues): HudShapeOutlineStep[] => {
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ from, color }') });
    return [];
  }
  checkKeys(value, OUTLINE_STEP_KEYS, path, issues);
  const from = numberAt(value.from, `${path}.from`, issues);
  const color = nonEmptyText(value.color);
  if (value.from === undefined) issues.push({ path: `${path}.from`, message: ISSUE.needs('step', 'from') });
  if (!color) issues.push({ path: `${path}.color`, message: ISSUE.text('colour') });
  return from !== undefined && color ? [{ from, color }] : [];
};

const stepsAt = (value: unknown, path: string, issues: Issues): HudShapeOutlineStep[] => {
  if (Array.isArray(value) && value.length) {
    return value.flatMap((step, index) => stepAt(step, `${path}[${index}]`, issues));
  }
  issues.push({ path, message: ISSUE.filledList('{ from, color }') });
  return [];
};

const shapeOutlineAt = (value: unknown, { path, issues, context }: ValueSite): HudShapeOutline | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ width, steps, of?, rimWidth? }') });
    return undefined;
  }
  checkKeys(value, OUTLINE_KEYS, path, issues);
  const width = validateValue(value.width, `${path}.width`, issues, context);
  const steps = stepsAt(value.steps, `${path}.steps`, issues);
  const of = validateValue(value.of, `${path}.of`, issues, context);
  const rimWidth = validateValue(value.rimWidth, `${path}.rimWidth`, issues, context);
  if (value.width === undefined) issues.push({ path: `${path}.width`, message: ISSUE.needs('outline', 'width') });
  if (width === undefined || !steps.length) return undefined;
  return { width, steps, ...(of !== undefined ? { of } : {}), ...(rimWidth !== undefined ? { rimWidth } : {}) };
};

export { shapeOutlineAt };
