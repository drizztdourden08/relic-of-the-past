/* @layer renderer-other @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';

const refuseEdit = (): Promise<{ success: false; error: string }> =>
  Promise.resolve({ success: false, error: textOf(msg('views-data-inspector:err.needsDesktop')) });

export { refuseEdit };
