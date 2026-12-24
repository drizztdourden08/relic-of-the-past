/* @layer shared-hud @kind logic */
import { isRecord } from '../../layouts/validate-box/is-record';

const mapStrings = <T>(value: T, change: (text: string) => string): T => {
  const mapped = (one: unknown): unknown => {
    if (typeof one === 'string') return change(one);
    if (Array.isArray(one)) return one.map(mapped);
    if (!isRecord(one)) return one;
    return Object.fromEntries(Object.entries(one).map(([field, inner]) => [field, mapped(inner)]));
  };
  return mapped(value) as T;
};

export { mapStrings };
