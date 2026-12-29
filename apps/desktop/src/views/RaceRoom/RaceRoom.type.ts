/* @layer renderer-components @kind types */
import type { RoomRules } from '@rotp/race-lobby';

interface RoomRulesNoteProps {
  rules: RoomRules;
}

interface RoomStartProps {
  onAlone: () => void;
}

interface RoomFilesProps {
  profile: Profile;
}

export type { RoomFilesProps, RoomRulesNoteProps, RoomStartProps };
