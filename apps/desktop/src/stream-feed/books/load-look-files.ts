/* @layer renderer-lib @kind logic */
import { MIME_BY_EXT } from '@rotp/hud';
import type { GlyphPack } from '@rotp/input-mapping';
import type { LookFiles, PackedPlayerSheet } from '@rotp/stream-views';
import { getActiveProfileId } from '@app/game';
import { liveSettingsNow } from '@app/game/live-settings';
import { readWornSheet } from '@app/game/player-sheet/read-worn-sheet';
import { listLayouts } from '@app/hud/layout-document-io';
import { allGlyphPacks, readGlyphPictures } from '@app/hud/custom-glyph-store';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { bytesText } from '@app/stream-stores/bytes-text';
import { loadNameTable } from '@app/views/PauseMenuView/behavior/load-name-table';
import { readTitleProgress } from '@app/views/TitleView/behavior/read-title-progress';
import { NO_LOOK_FILES, PNG_TYPE } from '../stream-feed.constants';

const settled = async <T>(work: Promise<T>, otherwise: T): Promise<T> => {
  try {
    return await work;
  } catch {
    return otherwise;
  }
};

const typeOf = (fileKey: string): string => MIME_BY_EXT[fileKey.split('.').pop()?.toLowerCase() ?? ''] ?? PNG_TYPE;

const heroNow = async (): Promise<PackedPlayerSheet | null> => {
  const sheet = await readWornSheet(useSpriteAvailabilityStore.getState().romFile, liveSettingsNow()?.linkSprite ?? null);
  return sheet && { ...sheet, pixels: bytesText.write(sheet.pixels) };
};

const picturesOf = async (packs: readonly GlyphPack[]): Promise<LookFiles['glyphPictures']> => {
  const pictures = await Promise.all(packs.filter((pack) => !pack.builtIn).map(readGlyphPictures));
  return Object.fromEntries(pictures.flat().map(({ fileKey, bytes }) => [
    fileKey, `data:${typeOf(fileKey)};base64,${bytesText.write(bytes)}`,
  ]));
};

const ownLayouts = async (): Promise<LookFiles['layouts']> =>
  Object.fromEntries((await listLayouts()).filter(({ builtIn }) => !builtIn).map((layout) => [layout.id, layout]));

const loadLookFiles = async (): Promise<LookFiles> => {
  const profileId = getActiveProfileId();
  const [hero, progress, pauseNames, glyphPacks, layouts] = await Promise.all([
    settled(heroNow(), NO_LOOK_FILES.hero),
    settled(profileId ? readTitleProgress(profileId) : Promise.resolve(NO_LOOK_FILES.progress), NO_LOOK_FILES.progress),
    settled<object | null>(loadNameTable(profileId), null),
    settled<readonly GlyphPack[]>(allGlyphPacks(), []),
    settled(ownLayouts(), NO_LOOK_FILES.layouts),
  ]);
  return { hero, progress, pauseNames, glyphPacks, layouts, glyphPictures: await settled(picturesOf(glyphPacks), {}) };
};

export { loadLookFiles };
