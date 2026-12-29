/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, ButtonRow, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ROOM_COUNTDOWN_S } from '@rotp/race-lobby';
import { roomVoice } from '@app/game/race-room';
import type { RoomStartProps } from '../RaceRoom.type';

const RoomStart = ({ onAlone }: RoomStartProps) => {
  const t = useT();
  return (
    <Stack gap="sm">
      <Text variant="caption" tone="faint">{t('race-lobby:room.start-note', { command: `!countdown ${ROOM_COUNTDOWN_S}` })}</Text>
      <ButtonRow>
        <Button variant="primary" onClick={() => roomVoice.say(`!countdown ${ROOM_COUNTDOWN_S}`)}>{t('race-lobby:room.start')}</Button>
        <Button variant="secondary" onClick={onAlone}>{t('race-lobby:room.start-alone')}</Button>
      </ButtonRow>
    </Stack>
  );
};

export { RoomStart };
