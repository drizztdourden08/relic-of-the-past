/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Table, TableCell, TableRow, TableSection } from '@drizztdourden08/tessera/primitives';
import { savedAsKey } from '../behavior/saved-as-key';
import type { ExportTableProps } from './ExportTable.type';

const ExportTable = ({ rows }: ExportTableProps) => {
  const t = useT();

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
              {t(row.building ? 'views-sprite-studio:export.doorway' : 'views-sprite-studio:detail.picturesOf', { changed: row.changed, total: row.total })}
            </TableCell>
            <TableCell>
              {row.building || row.palettes === 0 ? t('views-sprite-studio:under.game') : t('views-sprite-studio:detail.palettes', { count: row.palettes })}
            </TableCell>
            <TableCell>{t(savedAsKey(row))}</TableCell>
          </TableRow>
        ))}
      </TableSection>
    </Table>
  );
};

export { ExportTable };
