/* @layer site-kit @kind logic */
import type { RunCardContent } from './RunCard';

const runCardText = (card: RunCardContent): string => {
  const { heading, badge, title, clock, facts, chips, codeLabel, code } = card;
  const lines = [
    `${heading} (${badge})`,
    ...(title === null ? [] : [title]),
    ...(clock === null ? [] : [clock.large, clock.small]),
    ...facts.map((fact) => `${fact.label}: ${fact.value}`),
    ...(chips.length === 0 ? [] : [chips.join(', ')]),
    `${codeLabel}: ${code}`,
  ];
  return lines.join('\n');
};

export { runCardText };
