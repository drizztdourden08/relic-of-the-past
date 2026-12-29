/* @layer packages @kind logic */
import type { OfficialBuild, OfficialBuildList } from '../build.type';
import { BUILD_LIST_KIND, BUILD_LIST_VERSION } from '../build.constants';

const buildListText = (builds: OfficialBuild[]): string => {
  const list: OfficialBuildList = { kind: BUILD_LIST_KIND, v: BUILD_LIST_VERSION, builds };
  return `${JSON.stringify(list, null, 2)}\n`;
};

export { buildListText };
