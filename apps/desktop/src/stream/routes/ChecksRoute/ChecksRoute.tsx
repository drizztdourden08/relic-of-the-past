/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Box, ProgressBar, Text } from '@drizztdourden08/tessera/primitives';
import { CheckCard } from '@app/compounds/ChecksTracker';
import '@app/views/CheckToasts/CheckToasts.css';
import { useStreamStore } from '../../store/useStreamStore';
import { GROUP_BY_AREA, NO_CARDS } from '../../stream.constants';
import type { RoutePageProps } from '../../stream.type';
import { groupChecks } from './behavior/group-checks';

const ChecksRoute = ({ options }: RoutePageProps) => {
  const cards = useStreamStore((s) => s.slices.tracker?.cards) ?? NO_CARDS;
  const taken = useStreamStore((s) => s.slices.tracker?.taken) ?? 0;
  const total = useStreamStore((s) => s.slices.tracker?.total) ?? 0;
  const t = useT();
  const rows = Number(options.rows);
  const byArea = options.group === GROUP_BY_AREA;
  const groups = useMemo(() => groupChecks(cards, rows, byArea), [cards, rows, byArea]);

  return (
    <Box className="stream-list">
      {total > 0 && (
        <Box className="stream-list__count">
          <ProgressBar
            value={taken}
            max={total}
            tone="secondary"
            label={t('stream-views:route.checks')}
            showValue
            formatValue={() => `${t('stream-views:route.checks')} ${taken} / ${total}`}
          />
        </Box>
      )}
      {groups.map(({ place, found }) => (
        <Box key={`${place ?? ''}:${found[0]?.check.id ?? ''}`} className="stream-list__group">
          {place !== null && <Text className="stream-list__place">{place}</Text>}
          {found.map(({ check, item, foreignItem }) => (
            <Box key={check.id} className="check-toast">
              <CheckCard check={check} status="completed" item={item} foreignItem={foreignItem} />
            </Box>
          ))}
        </Box>
      ))}
    </Box>
  );
};

export { ChecksRoute };
