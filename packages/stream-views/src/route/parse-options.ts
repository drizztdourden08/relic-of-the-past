/* @layer shared-config @kind logic */
import type { OptionValue, OptionValues, RouteDef } from './route.type';
import { readOption } from './read-option';

const parseOptions = ({ options }: RouteDef, saved: OptionValues, address: URLSearchParams): Record<string, OptionValue> =>
  Object.fromEntries(options.map((option) => [
    option.key,
    readOption(option, address.get(option.key)) ?? readOption(option, saved[option.key]) ?? option.initial,
  ]));

export { parseOptions };
