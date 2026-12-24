/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { HUD_PROBLEM_TEXT } from '@app/hud/hud-pack-actions';
import type { FailedDocument } from '@app/ipc';
import { FILE_PROBLEM_TEXT } from './failed-document-reason.constants';

const failedDocumentReason = (failed: FailedDocument): Message => {
  if (failed.container !== 'rhud') return FILE_PROBLEM_TEXT[failed.problem];
  const { problem, detail } = failed;
  return problem === 'unknown' ? msg('hud-editor:packs.problem.unknown') : HUD_PROBLEM_TEXT[problem](detail);
};

export { failedDocumentReason };
