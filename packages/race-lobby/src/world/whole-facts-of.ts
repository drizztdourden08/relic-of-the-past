/* @layer packages @kind logic */
import type { LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';
import { NO_VALUE, WORLD_FACTS } from './world.constants';

const wholeFactsOf = (known: LobbySetup['facts']): LobbySetup['facts'] =>
  WORLD_FACTS.map(({ name }) => known.find((fact) => fact.name === name) ?? { name, value: NO_VALUE });

export { wholeFactsOf };
