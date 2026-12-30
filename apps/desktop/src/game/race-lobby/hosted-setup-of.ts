/* @layer renderer-lib @kind logic */
import { packedPreRolledOf } from '@rotp/randomizer';
import { deliverableSets } from '@app/hooks/randomizer/deliverable-sets';
import type { HostedSetup, OpenLobbyInput } from './race-lobby.type';
import { BLOCK_OPTION } from './race-lobby.constants';

const hostedSetupOf = ({ form, randomizer: { options, seed } }: NonNullable<OpenLobbyInput['hosted']>): HostedSetup => ({
  form,
  options: [{ name: BLOCK_OPTION, value: packedPreRolledOf({ options, seedText: seed, deliverable: deliverableSets() }) }],
});

export { hostedSetupOf };
