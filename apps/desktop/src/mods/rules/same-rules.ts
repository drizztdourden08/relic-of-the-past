/* @layer renderer-other @kind logic */
import type { WantedRules } from './rules.type';

const sameRules = (one: readonly WantedRules[], other: readonly WantedRules[]): boolean =>
  one.length === other.length && one.every(({ id, code, numbers }, at) => {
    const twin = other[at];
    return twin?.id === id && twin.code === code && JSON.stringify(twin.numbers) === JSON.stringify(numbers);
  });

export { sameRules };
