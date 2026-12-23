/* @layer shared-storage @kind logic */
import type { NamePack } from '../names-pack.type';
import type { NamePackSummary } from './names-store.type';

const countOf = (pack: NamePack): number => {
  const keys = new Set<string>();
  for (const names of Object.values(pack.values)) {
    for (const key of Object.keys(names ?? {})) keys.add(key);
  }
  return keys.size;
};

const summaryOfPack = (pack: NamePack): NamePackSummary => ({
  id: pack.id,
  title: pack.title,
  author: pack.author,
  version: pack.version,
  description: pack.description,
  languages: Object.entries(pack.values).filter(([, names]) => Object.keys(names ?? {}).length > 0).map(([family]) => family),
  count: countOf(pack),
});

export { summaryOfPack };
