/* @layer shared-hud @kind logic */
import type { HudListName } from '../../types/hud-interact';
import type { HudMenuEntry } from '../menu-data.type';
import type { MenuMoment } from '../moment.type';

interface EntryTarget { list: HudListName; entry: HudMenuEntry }

const underCursor = ({ located }: MenuMoment): EntryTarget | null => (
  located?.list && located.entry ? { list: located.list, entry: located.entry } : null
);

const pickedUp = ({ state: { picked }, data }: MenuMoment): EntryTarget | null => {
  const entry = picked && data.lists[picked.list]?.find(({ id }) => id === picked.entry);
  return picked && entry ? { list: picked.list, entry } : null;
};

export { pickedUp, underCursor };
export type { EntryTarget };
