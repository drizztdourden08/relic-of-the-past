/* @layer renderer-app @kind types */
type RoomSettings = Pick<NonNullable<Profile['randomizer']>, 'serverUrl' | 'slotName' | 'password'>;

export type { RoomSettings };
