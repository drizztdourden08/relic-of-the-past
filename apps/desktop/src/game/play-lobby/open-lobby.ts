/* @layer renderer-lib @kind logic */
import { openPlayLobby } from '@drizztdourden08/brock-randomizer/archipelago';
import type { PlayOpenResult } from '@drizztdourden08/brock-randomizer/archipelago';
import { GAME_ID, wholeFactsOf } from '@rotp/race-lobby';
import { lobbySocketFor } from '@app/home-link';
import { appVersion } from '../run/app-version';
import { ROOMS } from './play-lobby.constants';
import type { OpenLobby } from './play-lobby.type';

const openLobby = async ({ server, password, title, play, options, facts }: OpenLobby): Promise<PlayOpenResult> => openPlayLobby({
  server,
  name: title,
  play,
  room: ROOMS[play],
  setup: { game: { id: GAME_ID, version: await appVersion() }, play, options, facts: wholeFactsOf(facts) },
  ...(password === '' ? {} : { password }),
}, { createSocket: lobbySocketFor(null) });

export { openLobby };
