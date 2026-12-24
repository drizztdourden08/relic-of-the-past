/* @layer renderer-components @kind constants */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { SramCommitFailure } from '@app/storage/sram-backups';

const SRAM_FAILURE_KEY: Record<SramCommitFailure, MessageKey> = {
  locked: 'save-studio:notice.locked',
  mismatch: 'save-studio:notice.mismatch',
  'not-restored': 'save-studio:notice.not-restored',
  refused: 'save-studio:notice.refused',
};

export { SRAM_FAILURE_KEY };
