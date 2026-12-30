/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { GroupCountsProps } from '../ChecksTracker.type';
import { GroupCountsSeparator } from './GroupCountsSeparator';
import './GroupCounts.css';

const GroupCounts = ({ stats, short, hidesReach = false }: GroupCountsProps) => {
  const t = useT();
  const { completed, reachable, blocked } = stats;
  return (
    <Box as="span" className="tracker-group__counts" title={t('compounds:tracker.group.title')}>
      <Text variant="caption" className="tracker-group__count--completed">{short ? completed : t('compounds:tracker.group.taken', { count: completed })}</Text>
      {!hidesReach && <GroupCountsSeparator />}
      {!hidesReach && (
        <Text variant="caption" className="tracker-group__count--reachable">{short ? reachable : t('compounds:tracker.group.open', { count: reachable })}</Text>
      )}
      <GroupCountsSeparator />
      <Text variant="caption" className="tracker-group__count--blocked">{short ? blocked : t('compounds:tracker.group.left', { count: blocked })}</Text>
    </Box>
  );
};

export { GroupCounts };
