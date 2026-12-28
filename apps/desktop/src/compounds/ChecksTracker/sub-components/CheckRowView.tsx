/* @layer renderer-components @kind component */
import { Box, Grid } from '@drizztdourden08/tessera/primitives';
import type { CheckRowViewProps } from '../ChecksTracker.type';
import { CheckCard } from './CheckCard';
import { TrackerCheckRow } from './TrackerCheckRow';
import './CheckRowView.css';

const CheckRowView = (props: CheckRowViewProps) => {
  const { row, columns, statuses, eventStatus, viewMode, run } = props;

  if (viewMode === 'visual') {
    return (
      <Grid columns={columns} gap="xs" className="tracker-row">
        {row.entries.map(({ key, check, item }) => (
          <CheckCard
            key={key} check={check} status={statuses.get(check.id) ?? 'blocked'} item={item}
            foreignItem={run?.foreignItems?.get(check.id)} now={eventStatus?.get(check.id)}
          />
        ))}
      </Grid>
    );
  }

  return (
    <Box className="tracker-row">
      {row.entries.map(({ key, check, item }) => (
        <TrackerCheckRow
          key={key} check={check} status={statuses.get(check.id) ?? 'blocked'} item={item} detailed={viewMode === 'detailed'}
          foreignItem={run?.foreignItems?.get(check.id)} now={eventStatus?.get(check.id)}
        />
      ))}
    </Box>
  );
};

export { CheckRowView };
