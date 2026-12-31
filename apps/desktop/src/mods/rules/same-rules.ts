/* @layer renderer-other @kind logic */
import type { WantedRules } from './rules.type';

const sameRules = (one: readonly WantedRules[], other: readonly WantedRules[]): boolean =>
  one.length === other.length && one.every(({ id, code, lines }, at) => {
    const twin = other[at];
    return twin?.id === id && twin.code === code && JSON.stringify(twin.lines) === JSON.stringify(lines);
  });

export { sameRules };
