/* @layer renderer-app @kind logic */
import type { ProfileStoreHooks } from '@drizztdourden08/brock-core';

const chosenPacks = ({ namePacks, spritePacks }: Pick<Profile, 'namePacks' | 'spritePacks'>): Pick<Profile, 'namePacks' | 'spritePacks'> => ({
  ...(namePacks?.length ? { namePacks } : {}),
  ...(spritePacks?.length ? { spritePacks } : {}),
});

const raceOf = ({ race, raceLobby }: Pick<Profile, 'race' | 'raceLobby'>): Pick<Profile, 'race' | 'raceLobby'> =>
  (race === undefined ? {} : { race, ...(raceLobby === undefined ? {} : { raceLobby }) });

const rotpProfileHooks: ProfileStoreHooks = {
  build: ({ romFile, language, msuPack, namePacks, spritePacks, randomizer, race, raceLobby }) => {
    if (randomizer) randomizer.romFile = romFile ?? '';
    return {
      romFile: romFile ?? '',
      ...(language ? { language } : {}),
      ...(msuPack ? { msuPack } : {}),
      ...chosenPacks({ namePacks, spritePacks }),
      ...raceOf({ race, raceLobby }),
    };
  },
  patchable: ['language', 'msuPack', 'namePacks', 'spritePacks'],
  onCreate: async (profile, files) => {
    await files.mkdir(`profiles/${profile.id}/saves`);
  },
};

export { rotpProfileHooks };
