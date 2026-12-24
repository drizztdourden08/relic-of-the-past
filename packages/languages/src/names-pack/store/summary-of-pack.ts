/* @layer shared-storage @kind logic */
import type { NamePack } from '../names-pack.type';
import type { NamePackSummary } from './names-store.type';

const summaryOfPack = ({ id, title, author, version, description, languages, values }: NamePack): NamePackSummary => ({
  id,
  title,
  author,
  version,
  description,
  languages: languages.filter(({ key }) => Object.keys(values[key] ?? {}).length > 0),
  count: new Set(Object.values(values).flatMap((names) => Object.keys(names))).size,
});

export { summaryOfPack };
