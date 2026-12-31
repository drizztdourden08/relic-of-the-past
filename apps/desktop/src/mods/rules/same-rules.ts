/* @layer renderer-other @kind logic */
import type { WantedRules } from './rules.type';

const sameRules = (one: readonly WantedRules[], other: readonly WantedRules[]): boolean =>
  one.length === other.length && one.every(({ id, code }, at) => other[at]?.id === id && other[at]?.code === code);

export { sameRules };
