/* @layer renderer-components @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { NamesPackDialogText } from '../../NamesPackDialog.type';

const PACK_VERSION = '1.0.0';

const DIALOG_TEXT: NamesPackDialogText = {
  title: msg('data-manager:names-packs.from-patch'),
  message: msg('data-manager:names-from-patch.message'),
  confirm: msg('data-manager:package-names.save'),
};

export { DIALOG_TEXT, PACK_VERSION };
