/* @layer packages @kind logic */
import type { RuleMessage } from './rules-box.type';

const messagesIn = (text: string): RuleMessage[] =>
  (JSON.parse(text) as [string, unknown][]).map(([name, value]) => ({ name, value }));

export { messagesIn };
