/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { Box, Table, TableCell, TableRow, TableSection } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { StudioTabProps } from '../../behavior/studio-tab.type';
import { useCompletedChecks } from '../../behavior/useCompletedChecks';
import { dungeonRows } from './behavior/dungeon-rows';
import type { WorldFilter } from './DungeonsTab.type';
import { DungeonRow } from './sub-components/DungeonRow';
import { DungeonToolbar } from './sub-components/DungeonToolbar';
import './DungeonsTab.css';

/**
 * The Dungeons tab of a save file: one row per dungeon record. The toolbar acts on every
 * dungeon whatever the filter shows, and "Complete up to" follows record order.
 */
const DungeonsTab = ({ block, readOnly, change }: StudioTabProps) => {
  const t = useT();
  const [filter, setFilter] = useState<WorldFilter>('all');
  const completed = useCompletedChecks(block);
  const rows = useMemo(() => dungeonRows(completed), [completed]);
  const shown = filter === 'all' ? rows : rows.filter(({ world }) => world === filter);
  const edit = { block, readOnly, change };

  return (
    <Box className="save-studio__dungeons">
      <DungeonToolbar {...edit} rows={rows} filter={filter} onFilter={setFilter} />
      <Box className="save-studio__dungeons-table">
        <Table striped aria-label={t('save-studio-dungeons:tab.label')}>
          <TableSection head>
            <TableRow>
              <TableCell header>{t('save-studio-dungeons:column.dungeon')}</TableCell>
              <TableCell header>{t('save-studio-dungeons:column.small-keys')}</TableCell>
              <TableCell header align="center">{t('save-studio-dungeons:column.big-key')}</TableCell>
              <TableCell header align="center">{t('save-studio-dungeons:column.map')}</TableCell>
              <TableCell header align="center">{t('save-studio-dungeons:column.compass')}</TableCell>
              <TableCell header align="center">{t('save-studio-dungeons:column.boss')}</TableCell>
              <TableCell header>{t('save-studio-dungeons:column.prize')}</TableCell>
              <TableCell header>{t('save-studio-dungeons:column.checks')}</TableCell>
              <TableCell header>{t('save-studio-dungeons:column.actions')}</TableCell>
            </TableRow>
          </TableSection>
          <TableSection>
            {shown.map((row) => <DungeonRow key={row.dungeon.id} {...edit} row={row} />)}
          </TableSection>
        </Table>
      </Box>
    </Box>
  );
};

export { DungeonsTab };
