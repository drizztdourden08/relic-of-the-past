/* @layer packages @kind logic */
import type { RunBuild } from '@rotp/run-record';
import { LISTED_SYSTEMS, RELEASE_DOWNLOADS, RELEASE_VERSION } from '../build.constants';
import { buildListName } from './build-list-name';

const buildListUrl = ({ version, system }: Pick<RunBuild, 'version' | 'system'>): string | null => {
  const platform = system.split('-')[0] ?? '';
  if (!RELEASE_VERSION.test(version) || !LISTED_SYSTEMS.includes(platform)) return null;
  return `${RELEASE_DOWNLOADS}/v${version}/${buildListName(system)}`;
};

export { buildListUrl };
