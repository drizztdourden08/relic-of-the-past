/* @layer shared-storage @kind logic */
import { layoutById } from '@rotp/hud';
import { HUD_PACK_FORMAT, HUD_PACK_FORMAT_VERSION } from '@rotp/hub-contracts';
import type { HudPackGlyphSet } from '@rotp/hub-contracts';
import type { HudPackContent, HudPackPictureSet, HudPackSource } from '../hud-pack.type';
import { partsOfLayout } from '../parts-of-layout';
import { HudPackError } from '../problem/hud-pack-error';
import { layoutRefsOf } from '../refs/layout-refs-of';
import { withGlyphPacks } from '../refs/with-glyph-packs';
import { checkLayout } from './check-layout';
import { checkManifest } from './check-manifest';
import { pictureExtension } from './picture-extension';

const packedSet = (set: HudPackPictureSet, id: string, files: Map<string, Uint8Array>): HudPackGlyphSet => {
  const pictures: Record<string, string> = {};
  for (const { position, bytes } of set.pictures) {
    const ext = pictureExtension(bytes);
    if (ext === null) throw new HudPackError('bad-picture', `${set.name}, ${position}`);
    const file = `${id}-${position}.${ext}`;
    files.set(file, bytes);
    pictures[position] = file;
  }
  return { id, name: set.name.slice(0, 80), fallbackPack: set.fallbackPack, pictures };
};

const contentOfSource = ({ meta, layout, glyphSets }: HudPackSource): HudPackContent => {
  const names = new Map(glyphSets.map((set, at) => [set.id, `set-${at + 1}`]));
  const { basedOn, credit, ...own } = withGlyphPacks(layout, names);
  const checked = checkLayout({
    ...own,
    id: meta.id,
    name: meta.name,
    builtIn: false,
    ...(basedOn !== undefined && layoutById(basedOn) ? { basedOn } : {}),
  });

  const pictures = new Map<string, Uint8Array>();
  const manifest = checkManifest({
    format: HUD_PACK_FORMAT,
    formatVersion: HUD_PACK_FORMAT_VERSION,
    ...meta,
    parts: partsOfLayout(checked),
    glyphSets: glyphSets.map((set, at) => packedSet(set, `set-${at + 1}`, pictures)),
    gameSprites: layoutRefsOf(checked).sprites,
    ...(credit ? { basedOn: credit } : {}),
  });
  return { manifest, layout: checked, pictures, license: '' };
};

export { contentOfSource };
