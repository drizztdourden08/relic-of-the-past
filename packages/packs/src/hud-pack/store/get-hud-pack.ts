/* @layer shared-storage @kind logic */
import { readJson } from '@drizztdourden08/brock-core';
import type { FileStore } from '@drizztdourden08/brock-core';
import { HUD_PACK_FILES } from '@rotp/hub-contracts';
import type { HudPackManifest } from '@rotp/hub-contracts';
import type { HudLayout } from '@rotp/hud';
import { checkLayout } from '../archive/check-layout';
import { checkManifest } from '../archive/check-manifest';
import { partsOfLayout } from '../parts-of-layout';
import { withGlyphPacks } from '../refs/with-glyph-packs';
import type { InstalledHudPack } from './hud-pack-store.type';
import { hudPackLayoutId } from './hud-pack-layout-id';
import { hudPackPath } from './hud-pack-path';
import { installedGlyphSets } from './installed-glyph-sets';
import { isHudPackId } from './is-hud-pack-id';

const installedPack = (id: string, manifest: HudPackManifest, stored: HudLayout): InstalledHudPack => {
  const { name, author, version, license, description, gameSprites, basedOn } = manifest;
  const layoutId = hudPackLayoutId(id);
  const glyphSets = installedGlyphSets(id, manifest.glyphSets);
  const names = new Map(manifest.glyphSets.map((set, at) => [set.id, glyphSets[at]?.id ?? set.id]));
  return {
    summary: { id, layoutId, name, author, version, license, description, parts: partsOfLayout(stored), basedOn },
    layout: { ...withGlyphPacks(stored, names), id: layoutId, name, builtIn: true, credit: basedOn },
    glyphSets,
    gameSprites,
  };
};

const getHudPack = async (files: FileStore, id: string): Promise<InstalledHudPack | null> => {
  if (!isHudPackId(id)) return null;
  try {
    const manifest = checkManifest(await readJson<unknown>(files, hudPackPath(id, HUD_PACK_FILES.manifest), null));
    const layout = checkLayout(await readJson<unknown>(files, hudPackPath(id, HUD_PACK_FILES.layout), null));
    return installedPack(id, manifest, layout);
  } catch {
    return null;
  }
};

export { getHudPack };
