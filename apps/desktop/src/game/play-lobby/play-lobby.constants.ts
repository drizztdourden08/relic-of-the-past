/* @layer renderer-lib @kind constants */
import { PLAY_CAPABILITIES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { OpenLobby } from './play-lobby.type';

const CHANNELS = ['events.v1', 'relay.v1', 'live.v1'];

const CAPABILITIES: Readonly<Record<OpenLobby['play'], string[]>> = {
  seek: [...PLAY_CAPABILITIES.seek, ...CHANNELS],
  together: CHANNELS,
};

const RECONNECTS = 240;
const SILENT_MS = 12_000;
const LOOK_EVERY_MS = 1000;

export { CAPABILITIES, LOOK_EVERY_MS, RECONNECTS, SILENT_MS };
