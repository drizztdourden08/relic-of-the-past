/* @layer shared-hud @kind logic */
import { ENTRY_MARK } from './with-parts.constants';

const renameAddress = <T>(address: T, names: ReadonlyMap<string, string>): T | string => {
  if (typeof address !== 'string') return address;
  const [id = '', ...entry] = address.split(ENTRY_MARK);
  return [names.get(id) ?? id, ...entry].join(ENTRY_MARK);
};

export { renameAddress };
