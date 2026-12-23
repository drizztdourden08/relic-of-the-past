/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { Box, EmptyState, Table, TableCell, TableRow, TableSection } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { CheckRecord } from '@rotp/game-data';
import type { StudioTabProps } from '../../behavior/studio-tab.type';
import { useStoryRows } from './behavior/useStoryRows';
import type { StoryGroup } from './StoryTab.type';
import { StoryRow } from './sub-components/StoryRow';
import { StoryToolbar } from './sub-components/StoryToolbar';
import './StoryTab.css';

/**
 * The Story tab of a save file: every event record with what it needs. Ticking an event
 * writes each flag the tracker reads for it, and the linked rules add what the game writes
 * beside it. Only the story group has an order, so only its rows offer "Complete up to here".
 */
const StoryTab = ({ block, readOnly, change }: StudioTabProps) => {
  const t = useT();
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState<StoryGroup>('story');
  const { rows, shown } = useStoryRows(block, search, group);
  const story = useMemo(() => rows.filter((row) => row.group === 'story').map(({ check }) => check), [rows]);
  const upTo = (check: CheckRecord): readonly CheckRecord[] | null => {
    const at = story.indexOf(check);
    return at < 0 ? null : story.slice(0, at + 1);
  };

  return (
    <Box className="save-studio__story">
      <StoryToolbar search={search} onSearch={setSearch} group={group} onGroup={setGroup} />
      {shown.length === 0 ? <EmptyState size="sm" message={t('save-studio-story:empty')} /> : (
        <Box className="save-studio__story-table">
          <Table striped aria-label={t('save-studio-story:tab.label')}>
            <TableSection head>
              <TableRow>
                <TableCell header>{t('save-studio-story:column.event')}</TableCell>
                <TableCell header>{t('save-studio-story:column.needs')}</TableCell>
                <TableCell header>{t('save-studio-story:column.actions')}</TableCell>
              </TableRow>
            </TableSection>
            <TableSection>
              {shown.map((row) => (
                <StoryRow key={row.check.id} row={row} upTo={upTo(row.check)} block={block} readOnly={readOnly} change={change} />
              ))}
            </TableSection>
          </Table>
        </Box>
      )}
    </Box>
  );
};

export { StoryTab };
