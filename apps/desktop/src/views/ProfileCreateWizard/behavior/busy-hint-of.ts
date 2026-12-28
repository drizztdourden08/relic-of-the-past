/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';

const busyHintOf = (joining: number | null, t: I18n['t']): string =>
  (joining === null ? t('wizards:profile.busy.creating') : t('wizards:profile.busy.joining', { percent: Math.round(joining * 100) }));

export { busyHintOf };
