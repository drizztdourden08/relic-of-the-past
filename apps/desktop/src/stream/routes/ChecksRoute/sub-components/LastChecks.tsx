/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { CheckCard } from '@app/compounds/ChecksTracker';
import '@app/views/CheckToasts/CheckToasts.css';
import type { LastChecksProps } from '../ChecksRoute.type';

const LastChecks = ({ found }: LastChecksProps) => (
  <Box className="stream-checks__last">
    {found.map(({ check, item, foreignItem }) => (
      <Box key={check.id} className="check-toast">
        <CheckCard check={check} status="completed" item={item} foreignItem={foreignItem} />
      </Box>
    ))}
  </Box>
);

export { LastChecks };
