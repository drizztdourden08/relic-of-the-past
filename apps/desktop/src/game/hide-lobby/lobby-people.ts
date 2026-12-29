/* @layer bridge-wasm @kind logic */
import type { Channel } from '@rotp/play-together';
import type { LobbySession } from '../play-lobby';
import type { LobbyPeople } from './hide-lobby.type';

const lobbyPeople = (session: LobbySession, channel: Channel): { people: LobbyPeople; channel: Channel } => {
  const here = new Set<string>();
  const nameOf = (id: string): string | undefined => session.state.members.find((member) => member.id === id)?.displayName;
  const idOf = (name: string): string | undefined => session.state.members.find(({ displayName }) => displayName === name)?.id;

  return {
    people: { nameOf, idOf, isHere: (name) => here.has(idOf(name) ?? '') },
    channel: {
      ...channel,
      listen: (events) => channel.listen({
        ...events,
        joined: (id) => {
          here.add(id);
          events.joined(id);
        },
        left: (id) => {
          here.delete(id);
          events.left(id);
        },
      }),
    },
  };
};

export { lobbyPeople };
