/* @layer renderer-widgets @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { Hint } from '@drizztdourden08/tessera/primitives';

const pinHeaderHint = (t: I18n['t']): Hint => ({ label: t('views-checks:pin.label'), description: t('views-checks:pin.description') });

const notifyWhenClosedHint = (t: I18n['t']): Hint => ({ label: t('views-checks:closed.label'), description: t('views-checks:closed.description') });

const tellsHint = (t: I18n['t']): Hint => ({ label: t('views-checks:tells.label'), description: `${t('views-checks:tells.description')} ${t('views-checks:tells.revealed')}` });

const levelHint = (t: I18n['t']): Hint => ({ label: t('views-checks:tells.level.label'), description: t('views-checks:tells.level.description') });

export { levelHint, notifyWhenClosedHint, pinHeaderHint, tellsHint };

