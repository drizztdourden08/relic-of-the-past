/* @layer renderer-appshell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { RunRefusalKind } from '@app/stores/run-store';

const runRefusalMessage = (kind: RunRefusalKind, t: I18n['t']): string => {
  switch (kind) {
    case 'state-save':
      return t('views-game-session:runRefused.stateSave');
    case 'state-load':
      return t('views-game-session:runRefused.stateLoad');
    case 'round-state':
      return t('hide-and-seek:refused.states');
    case 'turbo':
      return t('views-game-session:runRefused.turbo');
    case 'seed-missing':
      return t('views-game-session:runRefused.seedMissing');
  }
};

export { runRefusalMessage };
