/* @layer renderer-lib @kind logic */
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import { archipelagoYamlOf } from './archipelago-yaml-of';

// A lobby takes 256 KB for a player file. The saved file is larger, so this one holds the packed block.
const lobbyYamlOf = (config: ProfileRandomizerConfig, appVersion: string) => archipelagoYamlOf(config, appVersion, { isPacked: true });

export { lobbyYamlOf };
