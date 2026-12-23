/* @layer shared-hud @kind logic */
import type { MenuMoment } from '../moment.type';
import type { EntryTarget } from './entry-target.type';

const pickedUp = ({ state: { picked }, data }: MenuMoment): EntryTarget | null => {
  const entry = picked && data.lists[picked.list]?.find(({ id }) => id === picked.entry);
  return picked && entry ? { list: picked.list, entry } : null;
};

export { pickedUp };
