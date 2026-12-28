/* @layer shared-hud @kind logic */
import { VERSION_SOURCES } from '../../data/versions';
import type { HudMenuData, HudMenuEntry } from '../menu-data.type';

const versionEntries = (entry: string | undefined, { lists }: HudMenuData): HudMenuEntry[] => {
  const source = entry === undefined ? undefined : VERSION_SOURCES[entry];
  if (!source) return [];
  const { from, only } = source;
  return (lists[from] ?? [])
    .filter(({ id }) => !only || only.includes(id))
    .map(({ apart: _apart, ...one }) => ({ ...one, list: from }));
};

export { versionEntries };
