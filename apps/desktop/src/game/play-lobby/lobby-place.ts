/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import type { LobbyPlace } from './play-lobby.type';

type OpenPart = Pick<LobbyPlace, 'server' | 'code' | 'name'>;

const isOpenPart = (value: unknown): value is OpenPart =>
  typeof value === 'object' && value !== null && ['server', 'code', 'name'].every((key) => typeof (value as Record<string, unknown>)[key] === 'string');

const createLobbyPlace = (id: string) => {
  const key = `rotp.lobby.${id}`;

  return {
    read: async (): Promise<LobbyPlace | null> => {
      try {
        const known: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
        const tokens = isOpenPart(known) ? await getPlatform().raceKeys?.readPlace(id) : null;
        return isOpenPart(known) && tokens ? { ...known, ...tokens } : null;
      } catch {
        return null;
      }
    },
    keep: async ({ server, code, name, joinToken, hostToken, token }: LobbyPlace): Promise<void> => {
      localStorage.setItem(key, JSON.stringify({ server, code, name }));
      if (joinToken !== undefined) await getPlatform().raceKeys?.keepPlace(id, { joinToken, hostToken, token });
    },
    forget: async (): Promise<void> => {
      localStorage.removeItem(key);
      await getPlatform().raceKeys?.forget(id).catch(() => undefined);
    },
  };
};

export { createLobbyPlace };
