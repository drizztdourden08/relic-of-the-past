/* @layer renderer-lib @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import type { LobbyPlace, OpenPart } from './play-lobby.type';

const isOpenPart = (value: unknown): value is OpenPart =>
  typeof value === 'object' && value !== null && ['server', 'code', 'name'].every((key) => typeof (value as Record<string, unknown>)[key] === 'string');

const createLobbyPlace = (id: string) => {
  const key = `rotp.lobby.${id}`;

  return {
    read: async (): Promise<LobbyPlace | null> => {
      try {
        const known: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
        const tokens = isOpenPart(known) ? await getPlatform().raceKeys?.readPlace(id) : null;
        if (!isOpenPart(known) || !tokens) return null;
        const { joinToken, ...rest } = tokens;
        return { ...known, ...rest, ...(joinToken === known.code ? {} : { joinToken }) };
      } catch {
        return null;
      }
    },
    keep: async ({ server, code, name, joinToken, hostToken, token }: LobbyPlace): Promise<void> => {
      localStorage.setItem(key, JSON.stringify({ server, code, name }));
      await getPlatform().raceKeys?.keepPlace(id, { joinToken: joinToken ?? code, hostToken, token });
    },
    forget: async (): Promise<void> => {
      localStorage.removeItem(key);
      await getPlatform().raceKeys?.forget(id).catch(() => undefined);
    },
  };
};

export { createLobbyPlace };
