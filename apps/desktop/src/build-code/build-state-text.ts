/* @layer renderer-other @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { BuildInfo } from '@rotp/build-code';

const buildStateText = ({ state, version }: Pick<BuildInfo, 'state' | 'version'>, t: I18n['t']): string => {
  switch (state) {
    case 'official': return t('build-code:state.official', { version });
    case 'changed': return t('build-code:state.changed');
    case 'development': return t('build-code:state.development');
    case 'unchecked': return t('build-code:state.unchecked');
  }
};

export { buildStateText };
