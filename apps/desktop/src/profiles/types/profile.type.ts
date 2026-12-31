/* @layer shared-types @kind types */
import type { RandomizerProfileConfig } from '@drizztdourden08/brock-randomizer';
import type { GameSettings } from '@rotp/features';
import type { RaceRoomForm } from '@rotp/randomizer';
import type { LobbyChoices } from '@rotp/race-lobby';
import type { RaceSetup } from '@rotp/run-record';
import '@app/randomizer/rotp-randomizer/rotp-randomizer-augment.type';

type ProfileRandomizerConfig = RandomizerProfileConfig;

interface Profile {
  id: string;
  name: string;
  romFile: string;
  created: number;
  lastPlayed: number;
  language?: string;
  msuPack?: string;
  namePacks?: string[];
  spritePacks?: string[];
  mods?: string[];
  modNamePacks?: string[];
  modRooms?: Record<string, number>;
  automation?: boolean;
  randomizer?: ProfileRandomizerConfig;
  race?: RaceSetup;
  raceLobby?: ProfileRaceLobby;
  raceRoom?: ProfileRaceRoom;
}

interface ProfileRaceRoom {
  form: RaceRoomForm;
  players: readonly string[];
}

interface ProfileRaceLobby {
  role: 'host' | 'guest';
  server: string;
  code: string;
  playerName: string;
  choices: LobbyChoices;
}

interface CreateProfileOptions {
  name: string;
  romFile: string;
  language?: string;
  msuPack?: string;
  namePacks?: string[];
  spritePacks?: string[];
  randomizer?: ProfileRandomizerConfig;
  race?: RaceSetup;
  raceLobby?: ProfileRaceLobby;
  raceRoom?: ProfileRaceRoom;
  initialConfig?: Partial<GameSettings>;
  signal?: AbortSignal;
}

type CreateProfileResult =
  | { success: true; profile: Profile; opened?: boolean }
  | { success: false; error: string; code?: string };

interface ProfilePatch {
  name?: string;
  language?: string | null;
  msuPack?: string | null;
  namePacks?: string[] | null;
  spritePacks?: string[] | null;
  mods?: string[] | null;
  modNamePacks?: string[] | null;
  modRooms?: Record<string, number> | null;
  randomizerConnection?: RandomizerConnectionPatch;
}

interface RandomizerConnectionPatch {
  serverUrl?: string;
  slotName?: string;
  password?: string | null;
  deathLink?: boolean;
  trackOtherPlayers?: boolean;
}

interface AppState {
  lastProfileId: string | null;
}

export type {
  AppState, CreateProfileOptions, CreateProfileResult, Profile, ProfilePatch, ProfileRaceLobby, ProfileRaceRoom, ProfileRandomizerConfig,
  RandomizerConnectionPatch,
};
