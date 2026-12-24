/* @layer renderer-appshell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { PackFileProblem } from '@rotp/hub-contracts';

const FILE_PROBLEM_TEXT: Record<PackFileProblem, Message> = {
  unreadable: msg('views-game-session:openFailed.unreadable'),
  'wrong-kind': msg('views-game-session:openFailed.wrongKind'),
  newer: msg('views-game-session:openFailed.newer'),
  'too-large': msg('views-game-session:openFailed.tooLarge'),
  damaged: msg('views-game-session:openFailed.damaged'),
  unknown: msg('views-game-session:openFailed.unknown'),
};

export { FILE_PROBLEM_TEXT };
