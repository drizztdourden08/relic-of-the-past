/* @layer renderer-components @kind logic */
import type { OptionValue, RouteDef, RouteOption } from '@rotp/stream-views';

const shownOptions = ({ options }: RouteDef, saved: Readonly<Record<string, OptionValue>>): RouteOption[] =>
  options.filter(({ when }) => {
    if (when === undefined) return true;
    const value = saved[when.key] ?? options.find(({ key }) => key === when.key)?.initial;
    return when.is.includes(String(value));
  });

export { shownOptions };
