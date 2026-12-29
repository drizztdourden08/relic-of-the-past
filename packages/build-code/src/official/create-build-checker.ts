/* @layer packages @kind logic */
import type { RunBuild } from '@rotp/run-record';
import type { BuildChecker, BuildListPorts, BuildState, OfficialBuild } from '../build.type';
import { KEPT_LISTS } from '../build.constants';
import { buildListUrl } from './build-list-url';
import { parseBuildList } from './parse-build-list';
import { readKeptLists } from './read-kept-lists';

const holds = (builds: OfficialBuild[], build: RunBuild): boolean =>
  builds.some(({ version, system, hash }) => version === build.version && system === build.system && hash === build.hash);

const createBuildChecker = (ports: BuildListPorts): BuildChecker => {
  const { fetchText, loadKept, saveKept } = ports;
  const asked = new Map<string, Promise<OfficialBuild[] | null>>();
  let saving: Promise<void> = Promise.resolve();

  const keep = async (url: string, text: string): Promise<void> => {
    const lists = readKeptLists(await loadKept());
    lists.delete(url);
    lists.set(url, text);
    await saveKept(JSON.stringify(Object.fromEntries([...lists].slice(-KEPT_LISTS))));
  };

  const askList = async (url: string): Promise<OfficialBuild[] | null> => {
    const text = await fetchText(url).catch(() => null);
    const builds = text === null ? null : parseBuildList(text);
    if (text === null || builds === null) {
      asked.delete(url);
      return null;
    }
    saving = saving.then(() => keep(url, text)).catch(() => undefined);
    await saving;
    return builds;
  };

  const askedList = (url: string): Promise<OfficialBuild[] | null> => {
    const known = asked.get(url) ?? askList(url);
    asked.set(url, known);
    return known;
  };

  const stateOf = async (build: RunBuild): Promise<BuildState> => {
    if (build.hash === null) return 'development';
    const url = buildListUrl(build);
    if (url === null) return 'unchecked';
    const keptText = readKeptLists(await loadKept().catch(() => null)).get(url);
    const kept = keptText === undefined ? null : parseBuildList(keptText);
    if (kept !== null && holds(kept, build)) return 'official';
    const builds = await askedList(url) ?? kept;
    if (builds === null) return 'unchecked';
    return holds(builds, build) ? 'official' : 'changed';
  };

  return { stateOf };
};

export { createBuildChecker };
