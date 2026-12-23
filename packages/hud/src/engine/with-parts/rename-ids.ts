/* @layer shared-hud @kind logic */
import { isRecord } from '../../layouts/validate-box/is-record';
import { ENTRY_MARK } from './with-parts.constants';
import type { Fields } from './with-parts.type';

type Names = ReadonlyMap<string, string>;

const renameAddress = (address: unknown, names: Names): unknown => {
  if (typeof address !== 'string') return address;
  const [id = '', ...entry] = address.split(ENTRY_MARK);
  return [names.get(id) ?? id, ...entry].join(ENTRY_MARK);
};

const idFieldsOf = (value: Fields): readonly string[] => {
  if (typeof value.kind === 'string') return ['id'];
  if (value.type === 'link') return ['from', 'to'];
  return value.do === 'focus' ? ['to'] : [];
};

const renameIds = (value: unknown, names: Names): unknown => {
  if (Array.isArray(value)) return value.map((one) => renameIds(one, names));
  if (!isRecord(value)) return value;
  const addresses = idFieldsOf(value);
  return Object.fromEntries(Object.entries(value).map(([field, one]) => {
    if (addresses.includes(field)) return [field, renameAddress(one, names)];
    if (field !== 'neighbours' || !isRecord(one)) return [field, renameIds(one, names)];
    return [field, Object.fromEntries(Object.entries(one).map(([way, id]) => [way, renameAddress(id, names)]))];
  }));
};

export { renameIds };
