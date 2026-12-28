/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Table, TableCell, TableRow, TableSection } from '@drizztdourden08/tessera/primitives';
import { SPRITE_PACK_FILES } from '@rotp/hub-contracts';
import { exportRows } from '../behavior/export-rows';
import type { ExportTableProps } from './ExportTable.type';

const ExportTable = ({ pack, entries }: ExportTableProps) => {
  const t = useT();
  const rows = useMemo(() => exportRows(pack, entries), [entries, pack]);

  return (
    <Table striped>
      <TableSection head>
        <TableRow>
          <TableCell header>{t('views-sprite-studio:export.column.replacement')}</TableCell>
          <TableCell header>{t('views-sprite-studio:export.column.pictures')}</TableCell>
          <TableCell header>{t('views-sprite-studio:export.column.colors')}</TableCell>
          <TableCell header>{t('views-sprite-studio:export.column.savedAs')}</TableCell>
        </TableRow>
      </TableSection>
      <TableSection>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>
              {row.building ? t('views-sprite-studio:export.doorway') : t('views-sprite-studio:detail.picturesOf', { changed: row.changed, total: row.total })}
            </TableCell>
            <TableCell>{row.building ? '' : t('views-sprite-studio:detail.palettes', { count: row.palettes })}</TableCell>
            <TableCell>{row.building ? SPRITE_PACK_FILES.manifest : `${SPRITE_PACK_FILES.sheets}${row.id}.png`}</TableCell>
          </TableRow>
        ))}
      </TableSection>
    </Table>
  );
};

export { ExportTable };
