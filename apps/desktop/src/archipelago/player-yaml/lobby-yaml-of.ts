/* @layer renderer-lib @kind logic */
import type { ProfileRandomizerConfig } from '@app/profiles/types';
import { archipelagoYamlOf } from './archipelago-yaml-of';

const lobbyYamlOf = (config: ProfileRandomizerConfig, appVersion: string) => archipelagoYamlOf(config, appVersion, { isPacked: true });

export { lobbyYamlOf };
