/* @layer packages @kind logic */
import { MOST_SHOWN } from './shown-value.constants';

const at = (value: unknown, name: string | number): unknown =>
  (typeof value === 'object' && value !== null ? (value as Record<string, unknown>)[name] : undefined);

const shownValue = (whole: unknown, path: readonly (string | number)[]): string | null => {
  const value = path.reduce(at, whole);
  return value === undefined ? null : JSON.stringify(value).slice(0, MOST_SHOWN);
};

export { shownValue };
