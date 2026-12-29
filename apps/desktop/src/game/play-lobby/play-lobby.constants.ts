/* @layer renderer-lib @kind constants */
import { PLAY_CAPABILITIES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { OpenLobby } from './play-lobby.type';

const CHANNELS = ['events.v1', 'relay.v1', 'live.v1'];

const CAPABILITIES: Readonly<Record<OpenLobby['play'], string[]>> = {
  seek: [...PLAY_CAPABILITIES.seek, ...CHANNELS],
  together: CHANNELS,
};

const ROOMS = { seek: 'self', together: 'game' } as const;

const RECONNECTS = 240;
const ENTRY_KIND = 'together.entry';
const PART_CHARS = 12_000;
const MAX_PARTS = 16;
const SILENT_MS = 12_000;
const LOOK_EVERY_MS = 1000;

export { CAPABILITIES, ENTRY_KIND, LOOK_EVERY_MS, MAX_PARTS, PART_CHARS, RECONNECTS, ROOMS, SILENT_MS };
