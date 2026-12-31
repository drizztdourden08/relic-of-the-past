/* @layer packages @kind logic */
import { RULE_HOOKS } from '@rotp/mod-rules';
import { eventEntryOf } from '../../reference/events/event-entry-of';

const eventsText = (): string => RULE_HOOKS.map((hook) => {
  const entry = eventEntryOf(hook);
  if (entry === undefined) throw new Error(`The event "${hook}" has no entry in the guide.`);
  return `## Event ${hook}\n\n${entry.when}\n\n- \`value\`: ${entry.value}\n- \`about\`: ${entry.about}\n- Answer: ${entry.answer}\n\n\`\`\`js\n${entry.example}\n\`\`\``;
}).join('\n\n');

export { eventsText };
