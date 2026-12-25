/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { NormalSaveInfo } from '@rotp/game-core';

const hideSaveNames = (saves: readonly NormalSaveInfo[], t: I18n['t']): NormalSaveInfo[] =>
  saves.map((save, index) => ({ ...save, name: t('views-game-layer:streamer.save', { number: index + 1 }) }));

export { hideSaveNames };
