/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { reportMissing } from '../validate-box';
import { validateValue } from '../validate-value';
import { enumArrayAt } from './enum-array-at';
import type { EnumArraySpec, MotionSite, PropertiesDuration } from './validate-motion.type';

const propertiesDurationAt = <T extends string>(
  value: Record<string, unknown>, spec: EnumArraySpec<T>, path: string, { issues, context }: MotionSite,
): PropertiesDuration<T> | undefined => {
  const properties = enumArrayAt(value.properties, spec, `${path}.properties`, issues);
  const duration = validateValue(value.duration, `${path}.duration`, issues, context);
  if (duration === undefined) {
    const message = ISSUE.needs('transition', 'duration');
    return reportMissing(value.duration, { path: `${path}.duration`, message }, issues);
  }
  return properties && { properties, duration };
};

export { propertiesDurationAt };
