/* @layer shared-hud @kind logic */
import type { MenuMoment } from '../moment.type';
import type { EntryTarget } from './entry-target.type';

const underCursor = ({ located }: MenuMoment): EntryTarget | null => (
  located?.list && located.entry ? { list: located.entry.list ?? located.list, entry: located.entry } : null
);

export { underCursor };
