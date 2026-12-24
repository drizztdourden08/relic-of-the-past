/* @layer shared-hud @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ANY_INPUT } from '../../engine/with-parts/with-parts.constants';
import { ISSUE } from '../issue-texts';
import type { Issues } from '../validate-box';
import type { ReflowWarning } from '../validate-motion-warnings';
import type { Visit } from './validate-parts.type';

const marksIn = (value: unknown): string[] => (
  typeof value === 'string' ? [...value.matchAll(ANY_INPUT)].flatMap(([, name]) => (name ? [name] : [])) : []
);

const unusedWarning = (part: string, input: string): ReflowWarning => ({
  nodeId: '', property: input, parentId: part, message: msg('hud:warning.unused-input', { part, input }),
});

const checkMarks = (part: string, inputs: readonly string[], visits: readonly Visit[], issues: Issues): ReflowWarning[] => {
  const used = new Set<string>();
  visits.forEach(({ value, path }) => marksIn(value).forEach((name) => {
    used.add(name);
    if (!inputs.includes(name)) issues.push({ path, message: ISSUE.noInput(part, name) });
  }));
  return inputs.filter((name) => !used.has(name)).map((name) => unusedWarning(part, name));
};

export { checkMarks };
