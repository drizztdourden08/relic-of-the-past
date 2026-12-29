/* @layer renderer-lib @kind logic */
const isRoomRace = ({ race, raceLobby }: Pick<Profile, 'race' | 'raceLobby'>): boolean => race?.items === 'archipelago' && raceLobby === undefined;

export { isRoomRace };
