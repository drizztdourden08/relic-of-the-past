/* @layer renderer-app @kind types */
import type { RaceSetup } from '@rotp/run-record';
import type { ProfileRaceLobby, ProfileRaceRoom } from '@app/profiles/types';
import type { ProfileCreateExtension, ProfileExtension, ProfilePatchExtension } from '@drizztdourden08/brock-core/augment';

declare module '@drizztdourden08/brock-core/augment' {
  interface ProfileExtension {
    romFile: string;
    language?: string;
    msuPack?: string;
    namePacks?: string[];
    spritePacks?: string[];
    mods?: string[];
    modNamePacks?: string[];
    modRooms?: Record<string, number>;
    race?: RaceSetup;
    raceLobby?: ProfileRaceLobby;
    raceRoom?: ProfileRaceRoom;
  }
  interface ProfileCreateExtension {
    romFile?: string;
    language?: string;
    msuPack?: string;
    namePacks?: string[];
    spritePacks?: string[];
    race?: RaceSetup;
    signal?: AbortSignal;
    raceLobby?: ProfileRaceLobby;
    raceRoom?: ProfileRaceRoom;
  }
  interface ProfilePatchExtension {
    language?: string | null;
    msuPack?: string | null;
    namePacks?: string[] | null;
    spritePacks?: string[] | null;
    mods?: string[] | null;
    modNamePacks?: string[] | null;
    modRooms?: Record<string, number> | null;
    raceLobby?: ProfileRaceLobby;
  }
}

export type { ProfileCreateExtension, ProfileExtension, ProfilePatchExtension };
