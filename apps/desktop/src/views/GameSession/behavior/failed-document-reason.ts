/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message, Text } from '@drizztdourden08/brock-core/i18n';
import { hudProblemText } from '@app/hud/hud-pack-actions';
import type { FailedDocument } from '@app/ipc';
import { FILE_PROBLEM_TEXT } from './failed-document-reason.constants';

const failedDocumentReason = (failed: FailedDocument, text: (text: Text) => string): Message => {
  if (failed.container !== 'rhud') return FILE_PROBLEM_TEXT[failed.problem];
  const { problem, detail, issue } = failed;
  return problem === 'unknown'
    ? msg('hud-editor:packs.problem.unknown')
    : hudProblemText({ problem, detail, issue }, text);
};

export { failedDocumentReason };
