/* @layer renderer-components @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Message } from '@drizztdourden08/brock-core/i18n';
import type { PackageState } from '../PackageNamesDialog.type';

const packageReason = ({ setId, set, title, count, all }: PackageState): Message | null => {
  if (!setId) return msg('data-manager:package-names.need-set');
  if (!set) return null;
  if (title.trim() === '') return msg('data-manager:package-names.need-title');
  if (all === 0) return msg('data-manager:package-names.need-names');
  return count === 0 ? msg('data-manager:package-names.need-change') : null;
};

export { packageReason };
