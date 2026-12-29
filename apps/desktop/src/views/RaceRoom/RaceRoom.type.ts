/* @layer renderer-components @kind types */
import type { RacePlace, RoomRules } from '@rotp/race-lobby';

interface RoomRulesNoteProps {
  rules: RoomRules;
}

interface RoomPeopleProps extends RoomRulesNoteProps {
  places: readonly RacePlace[];
  isReady: boolean;
}

interface RoomStartProps {
  onAlone: () => void;
}

interface RoomFilesProps {
  profile: Profile;
}

export type { RoomFilesProps, RoomPeopleProps, RoomRulesNoteProps, RoomStartProps };
