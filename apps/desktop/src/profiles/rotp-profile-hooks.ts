/* @layer renderer-app @kind logic */
import type { ProfileStoreHooks } from '@drizztdourden08/brock-core';

const chosenPacks = ({ namePacks, spritePacks }: Pick<Profile, 'namePacks' | 'spritePacks'>): Pick<Profile, 'namePacks' | 'spritePacks'> => ({
  ...(namePacks?.length ? { namePacks } : {}),
  ...(spritePacks?.length ? { spritePacks } : {}),
});

type RaceParts = Pick<Profile, 'race' | 'raceLobby' | 'raceRoom'>;

const raceOf = ({ race, raceLobby, raceRoom }: RaceParts): RaceParts => (race === undefined ? {} : {
  race,
  ...(raceLobby === undefined ? {} : { raceLobby }),
  ...(raceRoom === undefined ? {} : { raceRoom }),
});

const rotpProfileHooks: ProfileStoreHooks = {
  build: ({ romFile, language, msuPack, namePacks, spritePacks, randomizer, race, raceLobby, raceRoom }) => {
    if (randomizer) randomizer.romFile = romFile ?? '';
    return {
      romFile: romFile ?? '',
      ...(language ? { language } : {}),
      ...(msuPack ? { msuPack } : {}),
      ...chosenPacks({ namePacks, spritePacks }),
      ...raceOf({ race, raceLobby, raceRoom }),
    };
  },
  patchable: ['language', 'msuPack', 'namePacks', 'spritePacks'],
  onCreate: async (profile, files) => {
    await files.mkdir(`profiles/${profile.id}/saves`);
  },
};

export { rotpProfileHooks };
