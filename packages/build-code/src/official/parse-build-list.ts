/* @layer packages @kind logic */
import type { OfficialBuild, OfficialBuildList } from '../build.type';
import { BUILD_LIST_KIND, SHA256_HEX } from '../build.constants';

const isBuild = (value: unknown): value is OfficialBuild => {
  if (value === null || typeof value !== 'object') return false;
  const { version, system, hash } = value as Partial<OfficialBuild>;
  return typeof version === 'string' && typeof system === 'string' && typeof hash === 'string' && SHA256_HEX.test(hash);
};

const parseBuildList = (text: string): OfficialBuild[] | null => {
  try {
    const list = JSON.parse(text) as Partial<OfficialBuildList> | null;
    if (list?.kind !== BUILD_LIST_KIND || !Array.isArray(list.builds)) return null;
    return list.builds.filter(isBuild);
  } catch {
    return null;
  }
};

export { parseBuildList };
