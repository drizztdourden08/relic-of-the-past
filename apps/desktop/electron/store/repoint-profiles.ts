/* @layer electron-main @kind logic */
import { readdir } from 'fs/promises';
import { getUserDataPath, readJsonFile, writeJsonFile } from '@drizztdourden08/brock-electron/main';
import type { Profile } from '@drizztdourden08/brock-core/storage';
import { hudPackLayoutId, repointHudLayout } from '@rotp/packs';
import { storeFiles } from './store-files';
import type { PackList, SelectedPack } from './repoint-profiles.type';

const profileFile = (id: string): string => getUserDataPath('profiles', id, 'profile.json');

const configFile = (id: string): string => getUserDataPath('profiles', id, 'config.json');

const listProfiles = async (): Promise<Profile[]> => {
  const ids = await readdir(getUserDataPath('profiles')).catch(() => []);
  const profiles: Profile[] = [];
  for (const id of ids) {
    const profile = await readJsonFile<Profile | null>(profileFile(id), null);
    if (profile) profiles.push(profile);
  }
  return profiles.sort((a, b) => b.lastPlayed - a.lastPlayed);
};

const save = async (profile: Profile): Promise<boolean> => {
  await writeJsonFile(profileFile(profile.id), profile);
  return true;
};

const repointList = (profile: Profile, list: PackList, installedName: string, replacement: string | null): Promise<boolean> => {
  const packs = profile[list] ?? [];
  if (!packs.includes(installedName)) return Promise.resolve(false);
  const swap = replacement === null || packs.includes(replacement) ? [] : [replacement];
  const next = packs.flatMap((id) => (id === installedName ? swap : [id]));
  return save({ ...profile, [list]: next.length > 0 ? next : undefined });
};

const repointSprite = async (profile: Profile, installedName: string, replacement: string | null): Promise<boolean> => {
  const config = await readJsonFile<Record<string, unknown> | null>(configFile(profile.id), null);
  if (config?.linkSprite !== installedName) return false;
  await writeJsonFile(configFile(profile.id), { ...config, linkSprite: replacement });
  return true;
};

const repointHud = (profile: Profile, installedName: string, replacement: string | null): Promise<boolean> => (
  repointHudLayout(storeFiles, profile.id, hudPackLayoutId(installedName), replacement === null ? null : hudPackLayoutId(replacement))
);

const repointOne = (profile: Profile, pack: SelectedPack, replacement: string | null): Promise<boolean> => {
  const { kind, installedName } = pack;
  const value = replacement ?? undefined;
  if (kind === 'music') {
    return profile.msuPack === installedName ? save({ ...profile, msuPack: value }) : Promise.resolve(false);
  }
  if (kind === 'language') {
    return profile.language === installedName ? save({ ...profile, language: value }) : Promise.resolve(false);
  }
  if (kind === 'names') return repointList(profile, 'namePacks', installedName, replacement);
  if (kind === 'sprites') return repointList(profile, 'spritePacks', installedName, replacement);
  if (kind === 'hud') return repointHud(profile, installedName, replacement);
  return repointSprite(profile, installedName, replacement);
};

const repointProfiles = async (pack: SelectedPack, replacement: string | null): Promise<string[]> => {
  const changed: string[] = [];
  for (const profile of await listProfiles()) {
    if (await repointOne(profile, pack, replacement)) changed.push(profile.id);
  }
  return changed;
};

export { repointProfiles };
