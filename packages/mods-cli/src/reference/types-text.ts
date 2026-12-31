/* @layer packages @kind logic */
import { RULE_HOOKS } from '@rotp/mod-rules';
import { APP_CALLS, NET_ANSWER } from './calls/app-calls.constants';
import { PAGE_CALLS } from './calls/page-calls.constants';
import { RULE_CALLS } from './calls/rule-calls.constants';
import { eventEntryOf } from './events/event-entry-of';
import { interfaceText } from './interface-text';
import { RULES_TAIL, TYPES_HEAD } from './types-text.constants';

const rulesText = (): string => {
  const members = RULE_HOOKS.map((hook) => {
    const entry = eventEntryOf(hook);
    if (entry === undefined) throw new Error(`The event "${hook}" has no entry in the guide.`);
    return `  /**\n   * ${entry.when}\n   * Value: ${entry.value}.\n   * About: ${entry.about}.\n   * Answer: ${entry.answer}.\n   */\n  ${hook}?(context: RuleContext, value: number, about: number): number | void;`;
  });
  return `/** The events a rule can answer. */\ninterface ModRules {\n  /** The types of sprites the event "sprite" is called for. */\n  sprites?: number[];\n${members.join('\n')}\n}\n`;
};

const typesText = (): string => [
  TYPES_HEAD,
  interfaceText('ModApp', 'What "start" in app.js gets.', APP_CALLS),
  `${NET_ANSWER}\n`,
  interfaceText('ModPage', 'What "draw" in the script of a page gets.', PAGE_CALLS),
  interfaceText('RuleContext', 'The first value of every rule.', RULE_CALLS),
  rulesText(),
  RULES_TAIL,
].join('\n');

export { typesText };
