/* @layer shared-hud @kind logic */
import { isRecord } from '../../layouts/validate-box/is-record';
import { ANY_INPUT, MAX_FILLED_LENGTH, WHOLE_INPUT } from './with-parts.constants';
import type { GivenInputs } from './with-parts.type';

const inText = (given: GivenInputs, mark: string, name: string): string => {
  const value = given.get(name);
  if (value === undefined || isRecord(value) || Array.isArray(value)) return mark;
  return value === null ? '' : String(value);
};

const fillText = (text: string, given: GivenInputs): unknown => {
  const whole = WHOLE_INPUT.exec(text)?.[1];
  if (whole && given.has(whole)) return given.get(whole);
  const filled = text.replace(ANY_INPUT, (mark, name: string) => inText(given, mark, name));
  return filled === text || filled.length <= MAX_FILLED_LENGTH ? filled : '';
};

const fillGiven = (own: unknown, given: GivenInputs): unknown => (
  isRecord(own) ? Object.fromEntries(Object.entries(own).map(([name, one]) => [name, fillInputs(one, given)])) : own
);

const fillInputs = (value: unknown, given: GivenInputs): unknown => {
  if (typeof value === 'string') return fillText(value, given);
  if (Array.isArray(value)) return value.map((one) => fillInputs(one, given)).filter((one) => one !== null);
  if (!isRecord(value)) return value;
  const isUse = value.type === 'part';
  return Object.fromEntries(Object.entries(value)
    .map(([field, one]) => [field, isUse && field === 'with' ? fillGiven(one, given) : fillInputs(one, given)])
    .filter(([, one]) => one !== null));
};

export { fillInputs };
