/* @layer renderer-components @kind logic */
import { HINT_STATUSES } from './hint-statuses.constants';
import { NAMED_VALUES } from './localize-line.constants';
import { COUNT, STATUS } from './notice-rule.constants';
import type { NoticeRule, ResolveText } from './localize-notice.type';

const valueOf = (name: string, given: string, text: ResolveText): string | number => {
  if (name === COUNT) return Number(given);
  return name === STATUS ? text(HINT_STATUSES[given] ?? given) : given;
};

const localizeLine = (line: string, rules: readonly NoticeRule[], text: ResolveText): string | undefined => {
  for (const { pattern, key } of rules) {
    const match = pattern.exec(line);
    if (match === null) continue;
    const captured = Object.entries(match.groups ?? {}).map(([name, given]) => [name, valueOf(name, given, text)] as const);
    return text({ key, values: { ...NAMED_VALUES, ...Object.fromEntries(captured) } });
  }
  return undefined;
};

export { localizeLine };
