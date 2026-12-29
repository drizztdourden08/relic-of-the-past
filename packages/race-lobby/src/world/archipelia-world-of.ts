/* @layer packages @kind logic */
import { PLAY_CAPABILITIES, PLAY_PROTOCOL_VERSION, RACE_CAPABILITY } from '@drizztdourden08/archipelia-lobby-protocol';
import { RACE_BLOCK_BYTES } from '@rotp/run-record';
import { GAME_ID } from '../block/race-block.constants';
import type { ArchipeliaWorldFile, WorldInput } from './world.type';
import { RACE_PLAY, RULES_LABEL, SEEK_PLAY, TOGETHER_PLAY, WORLD_FACTS, WORLD_FORMAT } from './world.constants';

const archipeliaWorldOf = ({ gameName, appVersion, apworld }: WorldInput): ArchipeliaWorldFile => ({
  format: WORLD_FORMAT,
  game: { id: GAME_ID, name: gameName, version: appVersion },
  protocol: { versions: [PLAY_PROTOCOL_VERSION], capabilities: [RACE_CAPABILITY, ...PLAY_CAPABILITIES.seek] },
  plays: [RACE_PLAY, SEEK_PLAY, TOGETHER_PLAY],
  facts: WORLD_FACTS,
  archipelago: { game: gameName },
  apworld,
  data: { label: RULES_LABEL, maxBytes: RACE_BLOCK_BYTES },
});

export { archipeliaWorldOf };
