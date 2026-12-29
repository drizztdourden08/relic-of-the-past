/* @layer shared-config @kind logic */
import { readOption } from '../route/read-option';
import type { OptionValue, RouteDef } from '../route/route.type';
import { isRecord } from './is-record';

const normalizeOptions = ({ options }: RouteDef, raw: unknown): Record<string, OptionValue> => {
  const source = isRecord(raw) ? raw : {};
  const kept: Record<string, OptionValue> = {};
  for (const option of options) {
    const value = readOption(option, source[option.key]);
    if (value !== null) kept[option.key] = value;
  }
  return kept;
};

export { normalizeOptions };
