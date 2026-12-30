/* @layer packages @kind logic */
import type { LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { FACT } from '../block/race-block.constants';

const olderFactsOf = (facts: LobbySetup['facts']): LobbySetup['facts'] => facts.filter(({ name }) => name !== FACT.world);

export { olderFactsOf };
