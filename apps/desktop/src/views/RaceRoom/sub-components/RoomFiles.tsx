/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ArchipelagoFiles } from '@app/views/Randomizer/sub-components/ArchipelagoFiles';
import type { RoomFilesProps } from '../RaceRoom.type';

const RoomFiles = ({ profile: { randomizer, raceRoom } }: RoomFilesProps) => {
  const t = useT();
  if (randomizer === undefined || raceRoom === undefined) return null;
  return (
    <Stack gap="sm" align="start">
      <Text variant="caption" tone="faint">{t(`race-lobby:room.files-${raceRoom.form}`)}</Text>
      <ArchipelagoFiles config={randomizer} />
    </Stack>
  );
};

export { RoomFiles };
