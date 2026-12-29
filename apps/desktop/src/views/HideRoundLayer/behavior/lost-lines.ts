/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RoundLine } from '../HideRoundLayer.type';

const lostLines = (isLost: boolean, t: I18n['t']): RoundLine[] => (
  isLost ? [{ id: 'lost', values: { kind: 'place', tone: 'warning', title: t('play-lobby:status.reconnecting') } }] : []
);

export { lostLines };
