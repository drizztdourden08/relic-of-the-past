/* @layer renderer-other @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { BuildState } from '@rotp/build-code';
import type { RunBuild } from '@rotp/run-record';
import { useBuildStore } from '@app/stores/build-store';
import { buildsText } from './builds-text';

const buildsTextNow = (builds: readonly RunBuild[], t: I18n['t']): string | null => {
  const { info } = useBuildStore.getState();
  const states = builds.map(({ hash }): BuildState => (info !== null && info.hash === hash ? info.state : 'unchecked'));
  return builds.length === 0 ? null : buildsText(builds, states, t);
};

export { buildsTextNow };
