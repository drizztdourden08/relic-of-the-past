/* @layer renderer-lib @kind logic */
import { packedPreRolledOf } from '@rotp/randomizer';
import { deliverableSets } from '@app/hooks/randomizer/deliverable-sets';
import type { OpenLobbyInput, OpenSetup } from './race-lobby.type';
import { BLOCK_OPTION } from './race-lobby.constants';

const hostedSetupOf = async ({ form, randomizer: { options, seed } }: NonNullable<OpenLobbyInput['hosted']>): Promise<OpenSetup> => ({
  form,
  options: [{ name: BLOCK_OPTION, value: await packedPreRolledOf({ options, seedText: seed, deliverable: deliverableSets() }) }],
});

export { hostedSetupOf };
