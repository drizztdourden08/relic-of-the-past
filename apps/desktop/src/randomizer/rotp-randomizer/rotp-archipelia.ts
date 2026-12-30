/* @layer renderer-app @kind logic */
import type { ArchipeliaGame } from '@drizztdourden08/brock-randomizer';
import { AP_WORLD_VERSION, WORLD_MODULE_NAME } from '@rotp/randomizer';
import { lobbyYamlOf } from '@app/archipelago/player-yaml';
import { homeTrouble, lobbySocketFor } from '@app/home-link';
import { publicAsset } from '@app/public-asset/public-asset';
import { ROTP_LOBBY_CLIENT } from './rotp-archipelia.constants';

const rotpArchipelia: ArchipeliaGame = {
  module: WORLD_MODULE_NAME,
  worldVersion: AP_WORLD_VERSION,
  client: ROTP_LOBBY_CLIENT,
  playerFile: lobbyYamlOf,
  assetUrl: publicAsset,
  lobbySocketFor,
  unreachableText: homeTrouble.text,
};

export { rotpArchipelia };
