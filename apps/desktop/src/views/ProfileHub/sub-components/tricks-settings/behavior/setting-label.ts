/* @layer renderer-components @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { FEATURES_BY_ID } from '@rotp/features';

const settingLabel = (key: string): Text =>
  (key === 'vanillaSafe' ? msg('settings-gameplay:vanilla-safe.label') : FEATURES_BY_ID[key]?.label ?? key);

export { settingLabel };
