/* @layer renderer-other @kind logic */
import { buildInfoOf } from '@rotp/build-code';
import { useBuildStore } from '@app/stores/build-store';
import { buildStateOf } from './build-state-of';
import { programBuild } from './program-build';

const loadBuildInfo = async (): Promise<void> => {
  const { info } = useBuildStore.getState();
  if (info !== null && info.state !== 'unchecked') return;
  const build = await programBuild();
  if (build === null) return;
  if (info === null) useBuildStore.setState({ info: buildInfoOf(build, build.hash === null ? 'development' : 'unchecked') });
  useBuildStore.setState({ info: buildInfoOf(build, await buildStateOf(build)) });
};

export { loadBuildInfo };
