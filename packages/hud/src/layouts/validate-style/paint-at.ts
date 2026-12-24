/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, numberAt, oneOf } from '../validate-box';
import { validateValue } from '../validate-value';
import { GRADIENTS, IMAGE_SIZES, REPEATS } from './validate-style.constants';
import type { PaintOptions } from './validate-style.type';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';
import type { GradientStop, Paint } from '../../types/hud-value';

const stopAt = (value: unknown, path: string, issues: Issues): GradientStop | undefined => {
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.shape('{ at, color }') }); return undefined; }
  checkKeys(value, ['at', 'color'], path, issues);
  const at = numberAt(value.at, `${path}.at`, issues);
  if (typeof value.color !== 'string' || !value.color.trim()) {
    issues.push({ path: `${path}.color`, message: ISSUE.text('colour') });
    return undefined;
  }
  if (at === undefined) return undefined;
  return { at, color: value.color };
};

const gradientPaint = (value: Record<string, unknown>, path: string, issues: Issues, context: ValueContext): Paint | undefined => {
  checkKeys(value, ['gradient', 'angle', 'stops'], path, issues);
  const gradient = oneOf(value.gradient, GRADIENTS, `${path}.gradient`, issues);
  const angle = validateValue(value.angle, `${path}.angle`, issues, context);
  if (!Array.isArray(value.stops) || value.stops.length === 0) {
    issues.push({ path: `${path}.stops`, message: ISSUE.filledList('{ at, color }') });
    return undefined;
  }
  const stops = value.stops
    .map((stop, i) => stopAt(stop, `${path}.stops[${i}]`, issues))
    .filter((stop): stop is GradientStop => stop !== undefined);
  if (!gradient || stops.length !== value.stops.length) return undefined;
  return { gradient, ...(angle !== undefined ? { angle } : {}), stops };
};

const imagePaint = (value: Record<string, unknown>, path: string, issues: Issues): Paint | undefined => {
  checkKeys(value, ['image', 'repeat', 'size'], path, issues);
  if (typeof value.image !== 'string' || !value.image.trim()) {
    issues.push({ path: `${path}.image`, message: ISSUE.text('file') });
    return undefined;
  }
  const repeat = oneOf(value.repeat, REPEATS, `${path}.repeat`, issues);
  const size = oneOf(value.size, IMAGE_SIZES, `${path}.size`, issues);
  return { image: value.image, ...(repeat ? { repeat } : {}), ...(size ? { size } : {}) };
};

const paintAt = (value: unknown, path: string, issues: Issues, options: PaintOptions = {}): Paint | undefined => {
  const { required = false, context = {} } = options;
  if (value === undefined) {
    if (required) issues.push({ path, message: ISSUE.colourNeeded() });
    return undefined;
  }
  if (typeof value === 'string') return value;
  if (isRecord(value) && 'gradient' in value) return gradientPaint(value, path, issues, context);
  if (isRecord(value) && 'image' in value) return imagePaint(value, path, issues);
  issues.push({ path, message: ISSUE.paint() });
  return undefined;
};

export { paintAt };
