/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { FileSelectLook } from '@rotp/features';

const fileSelectLookName = (value: unknown, t: I18n['t']): string => (
  t(`settings-hud:option.file-select-looks.${(value ?? 'match') as FileSelectLook}.label`)
);

export { fileSelectLookName };
