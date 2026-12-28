/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { CheckCard } from '@app/compounds/ChecksTracker';
import '@app/views/CheckToasts/CheckToasts.css';
import { useStreamStore } from '../../store/useStreamStore';
import { GROUP_BY_AREA, NO_IDS } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { groupChecks } from './behavior/group-checks';

const ChecksRoute = ({ options }: RoutePageProps) => {
  const completed = useStreamStore((s) => s.slices.tracker?.completed) ?? NO_IDS;
  const rows = Number(options.rows);
  const byArea = options.group === GROUP_BY_AREA;
  const groups = useMemo(() => groupChecks(completed, rows, byArea), [completed, rows, byArea]);

  return (
    <Box className="stream-list">
      {groups.map(({ place, checks }) => (
        <Box key={`${place ?? ''}:${checks[0]?.id ?? ''}`} className="stream-list__group">
          {place !== null && <Text className="stream-list__place">{place}</Text>}
          {checks.map((check) => (
            <Box key={check.id} className="check-toast">
              <CheckCard check={check} status="completed" />
            </Box>
          ))}
        </Box>
      ))}
    </Box>
  );
};

export { ChecksRoute };
