/* @layer renderer-other @kind types */
import type { PlatformPorts } from '@drizztdourden08/brock-core/augment';
import type { BuildsPort } from './builds-port.type';
import type { HomeLinkPort } from './home-link-port.type';
import type { RaceKeysPort } from './race-keys-port.type';
import type { SpritesPort } from './sprites-port.type';

declare module '@drizztdourden08/brock-core/augment' {
  interface PlatformPorts {
    sprites?: SpritesPort;
    builds?: BuildsPort;
    raceKeys?: RaceKeysPort;
    homeLink?: HomeLinkPort;
  }
}

export type { PlatformPorts };
