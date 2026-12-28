/* @layer shared-hud @kind logic */
import { VERSION_SOURCES } from '../../data/versions';
import { ADDRESS_MARK } from '../moment/moment.constants';

const otherVersions = (address: string | null): string[] => {
  const [node = '', entry, ...outer] = (address ?? '').split(ADDRESS_MARK);
  if (entry === undefined) return [];
  return (VERSION_SOURCES[entry]?.only ?? []).map((id) => [node, id, ...outer].join(ADDRESS_MARK));
};

export { otherVersions };
