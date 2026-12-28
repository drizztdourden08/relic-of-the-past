/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { WholePage } from '../../parts/WholePage';
import { useStreamStore } from '../../store/useStreamStore';
import { NO_AREAS, NO_CARDS } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { lastChecks } from './behavior/last-checks';
import { leastRoom } from './behavior/least-room';
import { AreaList } from './sub-components/AreaList';
import { CountBar } from './sub-components/CountBar';
import { LastChecks } from './sub-components/LastChecks';
import './ChecksRoute.css';

const ChecksRoute = ({ options }: RoutePageProps) => {
  const tracker = useStreamStore((s) => s.slices.tracker);
  const cards = tracker?.cards ?? NO_CARDS;
  const rows = Number(options.rows);
  const found = useMemo(() => lastChecks(cards, rows), [cards, rows]);
  const areas = options.areas === false ? NO_AREAS : tracker?.areas ?? NO_AREAS;
  const least = useMemo(() => leastRoom(rows, areas), [rows, areas]);
  if (!tracker) return null;

  return (
    <WholePage least={least}>
      <Box className="stream-checks">
        <CountBar taken={tracker.taken} total={tracker.total} />
        {areas.length > 0 && <AreaList areas={areas} />}
        {found.length > 0 && <LastChecks found={found} />}
      </Box>
    </WholePage>
  );
};

export { ChecksRoute };
