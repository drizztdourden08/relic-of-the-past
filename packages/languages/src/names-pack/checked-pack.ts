/* @layer shared-storage @kind logic */
import { isRecord } from './is-record';
import { NamesPackError } from './names-pack-error';
import { NAMES_PACK_FORMAT } from './names-pack.constants';
import type { NamePack } from './names-pack.type';
import { MAX_REPORTED } from './read-names-pack.constants';
import { validateNamesPack } from './validate-names-pack';

const isNewer = (value: unknown): boolean =>
  isRecord(value) && typeof value.format === 'number' && value.format > NAMES_PACK_FORMAT;

const placeOf = (path: string): string => path.split('.').join(' / ');

const checkedPack = (value: unknown): NamePack => {
  if (!isRecord(value)) throw new NamesPackError('not-a-pack', 'That file is not a names pack.');
  if (isNewer(value)) throw new NamesPackError('newer', 'This names pack needs a newer version of the app.');
  const issues = validateNamesPack(value);
  const [first] = issues;
  if (first === undefined) return value as NamePack;
  const found = issues.slice(0, MAX_REPORTED).map((issue) => `${issue.path}: ${issue.message}`);
  throw new NamesPackError('mistake', `This names pack cannot be used. ${found.join('; ')}`, placeOf(first.path));
};

export { checkedPack };
