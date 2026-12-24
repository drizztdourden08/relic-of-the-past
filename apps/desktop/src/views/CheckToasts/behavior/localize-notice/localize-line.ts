/* @layer renderer-components @kind logic */
import type { MessageValues } from '@drizztdourden08/brock-core/i18n';
import { HINT_STATUSES } from './hint-statuses.constants';
import { COUNT, NAME_MARK, NAMED_TOKENS, STATUS } from './notice-rule.constants';
import type { NoticeRule, ResolveText } from './localize-notice.type';

const NAMED_VALUES: MessageValues = Object.fromEntries(NAMED_TOKENS.map((token) => [token, `${NAME_MARK}${token}${NAME_MARK}`]));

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
