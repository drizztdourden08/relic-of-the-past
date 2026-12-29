/* @layer bridge-wasm @kind types */
import type { HideRules } from '@rotp/play-modes';

interface LobbyFind {
  seeker: string;
  at: number;
}

interface LobbyPeople {
  idOf: (name: string) => string | undefined;
  nameOf: (id: string) => string | undefined;
  isHere: (name: string) => boolean;
}

interface OpenHideLobby {
  server: string;
  password: string;
  name: string;
  title: string;
  rules: HideRules;
}

interface JoinHideLobby {
  server: string;
  code: string;
  name: string;
}

export type { JoinHideLobby, LobbyFind, LobbyPeople, OpenHideLobby };
