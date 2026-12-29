/* @layer renderer-other @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { buildInfoOf } from '@rotp/build-code';
import type { BuildState } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';
import { buildStateText } from './build-state-text';

const buildsText = (builds: readonly RunBuild[], states: readonly BuildState[], t: I18n['t']): string =>
  builds.map((build, index) => {
    const info = buildInfoOf(build, build.hash === null ? 'development' : states[index] ?? 'unchecked');
    const state = buildStateText(info, t);
    return info.code === null ? state : `${info.code}, ${state}`;
  }).join('; ');

export { buildsText };
