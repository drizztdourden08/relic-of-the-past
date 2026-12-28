/* @layer renderer-components @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import type { PlaceNameProps } from '../ChecksTracker.type';
import './PlaceName.css';

const PlaceName = (props: PlaceNameProps) => {
  const { name, tailAt = 0, className } = props;
  if (tailAt === 0) return <Text className={className} title={name}>{name}</Text>;
  return (
    <Box className={`tracker-place${className ? ` ${className}` : ''}`} title={name}>
      <Text className="tracker-place__head">{name.slice(0, tailAt)}</Text>
      <Text className="tracker-place__tail">{name.slice(tailAt)}</Text>
    </Box>
  );
};

export { PlaceName };
