/* @layer shared-hud @kind logic */
import type { HudIssue } from './issue-texts.type';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const issueLine = ({ path, message }: HudIssue, text: (text: Text) => string): string => (
  path ? `${path}: ${text(message)}` : text(message)
);

export { issueLine };
