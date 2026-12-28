/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { PatchState } from '../NamesFromPatch.type';

const patchReason = ({ baseId, patchId, compared, picked, title }: PatchState): Message | null => {
  if (!baseId || !patchId) return msg('data-manager:names-from-patch.need-sets');
  if (!compared || compared.found.proposals.length === 0) return null;
  if (picked.size === 0) return msg('data-manager:names-from-patch.need-names');
  return title.trim() === '' ? msg('data-manager:package-names.need-title') : null;
};

export { patchReason };
