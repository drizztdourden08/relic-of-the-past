/* @layer renderer-app @kind component */
import { Box, ProgressBar, Text } from '@drizztdourden08/tessera/primitives';
import type { AreaListProps } from '../ChecksRoute.type';

const AreaList = ({ areas }: AreaListProps) => (
  <Box as="ul" className="stream-checks__areas">
    {areas.map(({ name, taken, total }) => (
      <Box as="li" key={name} className="stream-checks__area" data-done={taken === total || undefined} data-started={taken > 0 || undefined}>
        <Text as="span" className="stream-checks__name">{name}</Text>
        <Text as="span" mono numeric>{`${taken}/${total}`}</Text>
        <ProgressBar value={taken} max={total} tone="success" label={name} className="stream-checks__bar" />
      </Box>
    ))}
  </Box>
);

export { AreaList };
