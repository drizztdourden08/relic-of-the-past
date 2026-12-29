/* @layer renderer-lib @kind logic */
import type { RacePack } from '@rotp/run-record';
import { sha256Hex } from '@rotp/run-record';
import { hostDrawnHud } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { DEFAULT_LAYOUT } from '@rotp/hud';
import { racePacks } from '@app/game/race/race-packs';
import { resolveStoredLayout } from '@app/hud/layout-document-io';
import type { RaceDraft, RacePlayFields } from './race-draft.type';

const hudPackOf = async ({ settings, hudLayout, ownGroups }: RaceDraft): Promise<RacePack[]> => {
  const drawn = hostDrawnHud((settings.hudStyle ?? 'vanilla') as GameSettings['hudStyle']);
  if (!drawn || ownGroups.includes('hud')) return [];
  const id = hudLayout ?? DEFAULT_LAYOUT.id;
  const layout = await resolveStoredLayout(id);
  return [{ kind: 'hud', id, version: sha256Hex(JSON.stringify(layout)) }];
};

const packsOfDraft = async (draft: RaceDraft, { language, msuPack }: RacePlayFields): Promise<RacePack[]> => {
  const { namePacks, spritePacks, ownGroups } = draft;
  const files = racePacks.of({
    language: language || undefined, msuPack: msuPack || undefined, namePacks: [...namePacks], spritePacks: [...spritePacks],
  });
  return [...files, ...await hudPackOf(draft)].filter(({ kind }) => !ownGroups.includes(kind));
};

export { packsOfDraft };
