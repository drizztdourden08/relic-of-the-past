/* @layer renderer-other @kind logic */
import { requireHostApi } from '@drizztdourden08/brock-react';
import type { RaceKeysPort } from '../race-keys-port.type';

const createElectronRaceKeys = (): RaceKeysPort => ({
  publicKey: (profileId) => requireHostApi().getRacePublicKey(profileId),
  sign: (profileId, text) => requireHostApi().signForRace(profileId, text),
  readPlace: (profileId) => requireHostApi().readRacePlace(profileId),
  keepPlace: (profileId, place) => requireHostApi().keepRacePlace(profileId, place),
  forget: (profileId) => requireHostApi().forgetRaceKeys(profileId),
});

export { createElectronRaceKeys };
