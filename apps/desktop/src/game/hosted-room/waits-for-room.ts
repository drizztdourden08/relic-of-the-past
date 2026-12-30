/* @layer renderer-lib @kind logic */
const waitsForRoom = ({ race, raceLobby, randomizer }: Pick<Profile, 'race' | 'raceLobby' | 'randomizer'>): boolean =>
  race?.items === 'archipelago' && raceLobby !== undefined && !randomizer?.serverUrl;

export { waitsForRoom };
