/* @layer renderer-components @kind logic */
import type { ConversionGroup, ConversionItem } from '../ConversionTable.type';

const listItems = (groups: ConversionGroup[], isOpen: (key: string) => boolean): ConversionItem[] => (
  groups.flatMap((group): ConversionItem[] => {
    const open = isOpen(group.key);
    const heading: ConversionItem = { kind: 'heading', id: `heading-${group.key}`, group, open };
    return open ? [heading, ...group.rows.map((row): ConversionItem => ({ kind: 'row', id: row.id, row }))] : [heading];
  })
);

export { listItems };
