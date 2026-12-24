/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, numberAt, oneOf, reportMissing } from '../validate-box';
import { validateValue } from '../validate-value';
import { easingAt } from './easing-at';
import { gateAt } from './gate-at';
import { ANIMATABLE_PROPERTIES, ANIMATION_KEYS, LOOPS } from './validate-motion.constants';
import type { Issues } from '../validate-box';
import type { HudAnimation, HudAnimationKeyframe } from '../../types/hud-motion';
import type { ValueContext } from '../validate-value.type';
import type { OptionalAnimationParts } from './validate-motion.type';

const keyframeAt = (
  value: unknown, path: string, issues: Issues, context: ValueContext,
): HudAnimationKeyframe | undefined => {
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.object('keyframe') }); return undefined; }
  checkKeys(value, ['at', 'value', 'easing'], path, issues);
  const at = numberAt(value.at, `${path}.at`, issues);
  if (at === undefined) {
    return reportMissing(value.at, { path: `${path}.at`, message: ISSUE.needs('keyframe', 'at') }, issues);
  }
  if (at < 0 || at > 1) issues.push({ path: `${path}.at`, message: ISSUE.between(0, 1) });
  const v = validateValue(value.value, `${path}.value`, issues, context);
  if (v === undefined) {
    return reportMissing(value.value, { path: `${path}.value`, message: ISSUE.needs('keyframe', 'value') }, issues);
  }
  const easing = easingAt(value.easing, `${path}.easing`, issues);
  return { at, value: v, ...(easing ? { easing } : {}) };
};

const keyframesAt = (
  value: Record<string, unknown>, path: string, issues: Issues, context: ValueContext,
): HudAnimationKeyframe[] | undefined => {
  if (!Array.isArray(value.keyframes) || value.keyframes.length < 2) {
    issues.push({ path: `${path}.keyframes`, message: ISSUE.twoKeyframes() });
    return undefined;
  }
  const keyframes = value.keyframes.map((k, i) => keyframeAt(k, `${path}.keyframes[${i}]`, issues, context));
  const valid = keyframes.filter((k): k is HudAnimationKeyframe => k !== undefined);
  return valid.length === keyframes.length ? valid : undefined;
};

const optionalParts = ({ when, delay, easing }: OptionalAnimationParts): Partial<HudAnimation> => ({
  ...(when ? { when } : {}),
  ...(delay !== undefined ? { delay } : {}),
  ...(easing ? { easing } : {}),
});

const animationAt = (value: unknown, path: string, issues: Issues, context: ValueContext): HudAnimation | undefined => {
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.object('animation') }); return undefined; }
  checkKeys(value, ANIMATION_KEYS, path, issues);
  const property = oneOf(value.property, ANIMATABLE_PROPERTIES, `${path}.property`, issues);
  if (!property) {
    const message = ISSUE.needs('animation', 'property');
    return reportMissing(value.property, { path: `${path}.property`, message }, issues);
  }
  const when = gateAt(value.when, `${path}.when`, issues, context);
  const keyframes = keyframesAt(value, path, issues, context);
  if (!keyframes) return undefined;
  const duration = validateValue(value.duration, `${path}.duration`, issues, context);
  if (duration === undefined) {
    const message = ISSUE.needs('animation', 'duration');
    return reportMissing(value.duration, { path: `${path}.duration`, message }, issues);
  }
  const delay = value.delay !== undefined ? validateValue(value.delay, `${path}.delay`, issues, context) : undefined;
  const loop = oneOf(value.loop, LOOPS, `${path}.loop`, issues);
  if (!loop) return reportMissing(value.loop, { path: `${path}.loop`, message: ISSUE.oneOf(LOOPS) }, issues);
  const easing = easingAt(value.easing, `${path}.easing`, issues);
  return { property, keyframes, duration, loop, ...optionalParts({ when, delay, easing }) };
};

const validateAnimations = (
  value: unknown, path: string, issues: Issues, context: ValueContext = {},
): HudAnimation[] | undefined => {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) { issues.push({ path, message: ISSUE.listOf('animations') }); return undefined; }
  const animations = value.map((a, i) => animationAt(a, `${path}[${i}]`, issues, context));
  const valid = animations.filter((a): a is HudAnimation => a !== undefined);
  return valid.length === animations.length ? valid : undefined;
};

export { validateAnimations };
