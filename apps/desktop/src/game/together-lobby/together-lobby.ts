/* @layer bridge-wasm @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { presetOf } from '@rotp/play-together';
import type { SharePresetId } from '@rotp/play-together';
import { useTogetherStore } from '@app/stores/together-store';
import { createLobbyChannel, createLobbyLife, createLobbyList } from '../play-lobby';
import type { LobbySession } from '../play-lobby';
import { startTogether } from '../together/start-together';
import { PLACE_ID, WORLD_FACT } from './together-lobby.constants';
import type { OpenTogether } from './together-lobby.type';
import { worldMark } from './world-mark';

const wanted: { share: SharePresetId } = { share: 'everything' };

const start = (session: LobbySession, name: string): (() => void) => {
  const list = createLobbyList(session);
  const channel = createLobbyChannel(session, () => ({}));
  const stop = startTogether({ channel, list }, { name, share: wanted.share }, (rules) => useTogetherStore.setState({ share: presetOf(rules) }));
  return () => {
    stop();
    list.stop();
    useTogetherStore.setState({ share: null });
  };
};

const life = createLobbyLife({
  play: 'together',
  placeId: PLACE_ID,
  start,
  refusalOf: ({ facts }) => {
    const world = facts.find(({ name }) => name === WORLD_FACT)?.value;
    return world === undefined || world === worldMark() ? null : msg('play-together:other-world');
  },
});

const togetherLobby = {
  ...life,
  open: async ({ share, ...lobby }: OpenTogether): Promise<void> => {
    wanted.share = share;
    await life.open({ ...lobby, options: [], facts: [{ name: WORLD_FACT, value: worldMark() }] });
  },
};

export { togetherLobby };
