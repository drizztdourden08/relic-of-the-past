/* @layer renderer-components @kind component */
import { Box, Grid } from '@drizztdourden08/tessera/primitives';
import { checkName } from '@app/game/record-text';
import type { CheckRowViewProps } from '../ChecksTracker.type';
import { CheckCard } from './CheckCard';
import { PlaceCard } from './PlaceCard';
import { PlaceRow } from './PlaceRow';
import { TrackerCheckRow } from './TrackerCheckRow';
import './CheckRowView.css';

const CheckRowView = (props: CheckRowViewProps) => {
  const { row, columns, statuses, eventStatus, viewMode, run, tails, path } = props;

  if (viewMode === 'visual') {
    return (
      <Grid columns={columns} gap="xs" className="tracker-row">
        {row.entries.map(({ key, check, item, gathered }) => (gathered ? <PlaceCard key={key} gathered={gathered} run={run} /> : (
          <CheckCard
            key={key} check={check} status={statuses.get(check.id) ?? 'blocked'} item={item}
            foreignItem={run?.foreignItems?.get(check.id)} picture={run?.itemPictures?.get(check.id)} now={eventStatus?.get(check.id)} leftOpen={run?.leftOpen?.has(check.id)}
            tricks={run?.tricks?.get(check.id)} tailAt={tails.get(checkName(check))} path={path}
          />
        )))}
      </Grid>
    );
  }

  return (
    <Box className="tracker-row">
      {row.entries.map(({ key, check, item, gathered }) => (gathered ? <PlaceRow key={key} gathered={gathered} run={run} detailed={viewMode === 'detailed'} /> : (
        <TrackerCheckRow
          key={key} check={check} status={statuses.get(check.id) ?? 'blocked'} item={item} detailed={viewMode === 'detailed'}
          foreignItem={run?.foreignItems?.get(check.id)} now={eventStatus?.get(check.id)} leftOpen={run?.leftOpen?.has(check.id)}
          tricks={run?.tricks?.get(check.id)} tailAt={tails.get(checkName(check))} path={path}
        />
      )))}
    </Box>
  );
};

export { CheckRowView };
