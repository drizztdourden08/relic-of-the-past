/* @layer bridge-wasm @kind logic */
import { seekOptionsOf } from '@rotp/play-modes';
import { hideAndSeek } from '../hide-and-seek';
import { createLobbyLife } from '../play-lobby';
import { PLACE_ID } from './hide-lobby.constants';
import type { OpenHideLobby } from './hide-lobby.type';
import { playInLobby } from './play-in-lobby';

const life = createLobbyLife({ play: 'seek', placeId: PLACE_ID, start: playInLobby, refusalOf: () => null });

const hideLobby = {
  ...life,
  open: async ({ rules, ...lobby }: OpenHideLobby): Promise<void> => {
    if (await life.open({ ...lobby, options: seekOptionsOf(rules), facts: [] })) hideAndSeek.open(rules);
  },
};

export { hideLobby };
