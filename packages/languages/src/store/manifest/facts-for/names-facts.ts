/* @layer shared-store @kind logic */
import { isNamePack } from '../../../names-pack';
import { summaryOfPack } from '../../../names-pack/store';
import type { KindFacts, FirstEntry } from '@rotp/hub-contracts';

const namesFacts = ({ manifest }: FirstEntry): KindFacts | null => {
  if (!isNamePack(manifest)) return null;
  const { title, languages, count } = summaryOfPack(manifest);
  return { kind: 'names', title, languages: languages.map(({ label }) => label), count };
};

export { namesFacts };
