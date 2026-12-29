/* @layer electron-main @kind logic */
import { join } from 'path';
import { isNetworkKey } from '@rotp/stream-views';
import type { StreamViewsSettings } from '@rotp/stream-views';
import type { ServerConfig } from '../server/server.type';
import { LOOPBACK_ADDRESS } from './host.constants';
import type { HostDeps } from './host.type';
import { privateAddresses } from './private-addresses';

const serverConfigOf = (settings: StreamViewsSettings, deps: HostDeps, spriteFolder: string | null): ServerConfig => {
  const { port, pageRoots, devServer, spritesRoot, allowNetwork, soundLabel } = deps;
  const { access, networkKey, routes, scenes, sound, timing } = settings;
  const networkOn = allowNetwork && access === 'local-network' && isNetworkKey(networkKey);
  return {
    port,
    loopbackAddress: LOOPBACK_ADDRESS,
    pageRoots,
    devServer,
    spritesDir: spriteFolder === null ? null : join(spritesRoot, spriteFolder),
    routes: { ...routes, sound: { ...routes.sound, on: routes.sound.on && sound === 'stream' } },
    scenes: scenes.map(({ id, width, height, boxes }) => ({ id, width, height, boxes })),
    networkKey: networkOn ? networkKey : null,
    networkAddresses: networkOn ? privateAddresses() : [],
    soundLabel: soundLabel(),
    pictureInStep: timing === 'in-step',
  };
};

export { serverConfigOf };
