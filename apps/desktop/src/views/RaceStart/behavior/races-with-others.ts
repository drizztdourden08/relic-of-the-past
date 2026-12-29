/* @layer renderer-components @kind logic */
import { isRoomRace } from '@app/game/race-room';

const racesWithOthers = (profile: Profile | null): boolean => profile !== null && (profile.raceLobby !== undefined || isRoomRace(profile));

export { racesWithOthers };
