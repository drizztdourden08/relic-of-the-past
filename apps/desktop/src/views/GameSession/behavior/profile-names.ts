/* @layer renderer-appshell @kind logic */
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { nameVariantOf } from '@rotp/languages';
import type { PackNames } from '@rotp/languages';
import { datHasLanguage } from '@app/game/dat-has-language';
import { log } from '@app/log-bus';
import * as assetsStore from '@app/storage/assets-store';
import { platformFiles } from '@app/storage/platform-files';

type ProfileNames = { buffer: ArrayBuffer; language: string | undefined; namePacks: PackNames[] };

const triedCodes = new Set<string>();

const rebuiltWith = async (romFile: string, code: string): Promise<ArrayBuffer | null> => {
  if (triedCodes.has(code)) return null;
  triedCodes.add(code);
  log.app(`Names packs changed for ${romFile}, baking the text again...`);
  const result = await assetsStore.extractAssets(romFile);
  const rebuilt = result.success ? await assetsStore.loadAssets(romFile) : null;
  return rebuilt && datHasLanguage(new Uint8Array(rebuilt), code) ? rebuilt : null;
};

const profileNames = async (profile: Profile, buffer: ArrayBuffer): Promise<ProfileNames> => {
  const plain: ProfileNames = { buffer, language: profile.language, namePacks: [] };
  try {
    const variant = await nameVariantOf(platformFiles(), profile.language ?? GAME_ROM_LANGUAGE, profile.namePacks ?? []);
    if (!variant || variant.packs.length === 0) return plain;
    if (datHasLanguage(new Uint8Array(buffer), variant.code)) return { buffer, language: variant.code, namePacks: variant.packs };
    const rebuilt = await rebuiltWith(profile.romFile, variant.code);
    if (rebuilt) return { buffer: rebuilt, language: variant.code, namePacks: variant.packs };
    log.app(`The names packs of "${profile.name}" could not be baked: the game starts with the language set's own names`, 'warn');
    return plain;
  } catch (err) {
    log.error(`Names packs skipped: ${err instanceof Error ? err.message : String(err)}`);
    return plain;
  }
};

export { profileNames };
