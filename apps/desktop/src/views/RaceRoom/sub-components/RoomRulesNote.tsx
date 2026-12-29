/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Callout } from '@drizztdourden08/tessera/primitives';
import type { RoomRulesNoteProps } from '../RaceRoom.type';

const RoomRulesNote = ({ rules: { spoiler, release, collect } }: RoomRulesNoteProps) => {
  const t = useT();
  const open = [
    ...(spoiler === true ? [t('race-lobby:room.has-spoiler')] : []),
    ...(release === true || collect === true ? [t('race-lobby:room.has-release')] : []),
  ];
  return open.length === 0 ? null : <Callout tone="warning">{open.join(' ')}</Callout>;
};

export { RoomRulesNote };
