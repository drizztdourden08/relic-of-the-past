/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { NamesPackDialogText } from '../NamesPackDialog.type';

const PACK_VERSION = '1.0.0';

const DIALOG_TEXT: NamesPackDialogText = {
  title: msg('data-manager:package-names.title'),
  message: msg('data-manager:package-names.message'),
  confirm: msg('data-manager:package-names.export'),
};

export { DIALOG_TEXT, PACK_VERSION };
