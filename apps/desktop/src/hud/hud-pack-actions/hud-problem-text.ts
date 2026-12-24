/* @layer renderer-lib @kind logic */
import type { Message, Text } from '@drizztdourden08/brock-core/i18n';
import { issueLine } from '@rotp/hud';
import type { HudPackError } from '@rotp/packs';
import { HUD_PROBLEM_TEXT } from './hud-problem-text.constants';

const hudProblemText = (
  failed: Pick<HudPackError, 'problem' | 'detail' | 'issue'>, text: (text: Text) => string,
): Message => {
  const { problem, detail, issue } = failed;
  return HUD_PROBLEM_TEXT[problem](issue ? issueLine(issue, text) : detail);
};

export { hudProblemText };
