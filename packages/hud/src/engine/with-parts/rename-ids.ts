/* @layer shared-hud @kind logic */
import { isRecord } from '../../layouts/validate-box/is-record';
import { renameAddress } from './rename-address';
import type { Names } from './rename-ids.type';
import type { Fields } from './with-parts.type';

const idFieldsOf = (value: Fields): readonly string[] => {
  if (typeof value.kind === 'string') return ['id'];
  if (value.type === 'link') return ['from', 'to', 'hero'];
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
