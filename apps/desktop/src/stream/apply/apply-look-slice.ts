/* @layer renderer-app @kind logic */
import { letterFeed } from '@rotp/game-core';
import type { PlayerSheet } from '@rotp/game-data';
import type { GlyphPack } from '@rotp/input-mapping';
import type { LookFiles, LookSlice, StreamLetters } from '@rotp/stream-views';
import { setActiveNames } from '@app/game/record-text/set-active-names';
import { glyphUrlCache } from '@app/hud/custom-glyph-store/glyph-url-cache';
import { gameI18n } from '@app/shell/game-locale';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import type { FedCore } from '@app/stores/fed-core-store';
import { applyStores } from '@app/stream-stores';
import { bytesText } from '@app/stream-stores/bytes-text';
import { applyWhenNew } from './apply-when-new';

const applyLetters = ({ font, alphabet, lang }: StreamLetters): Partial<FedCore> => {
  letterFeed.current = font && {
    key: font.key,
    tiles: bytesText.read(font.tiles),
    widths: bytesText.read(font.widths),
    palette: [...font.palette],
    alphabet,
    lang: lang ?? undefined,
  };
  return { lettersKey: `${font?.key ?? ''}:${font?.palette.join(',') ?? ''}:${alphabet.length}` };
};

const heroOf = ({ hero }: LookFiles): PlayerSheet | null => hero && { ...hero, pixels: bytesText.read(hero.pixels) };

const applyFiles = (files: LookFiles): Partial<FedCore> => {
  Object.entries(files.glyphPictures).forEach(([fileKey, url]) => glyphUrlCache.put(fileKey, url));
  return {
    hero: heroOf(files), progress: files.progress, pauseNames: files.pauseNames,
    glyphPacks: files.glyphPacks as readonly GlyphPack[],
  };
};

const applyLookSlice = ({ stores, language, names, letters, buttons, files }: LookSlice): void => {
  const { take } = useFedCoreStore.getState();
  applyWhenNew('language', language, () => void gameI18n.setLocale(language));
  applyWhenNew('names', names, () => setActiveNames(new Map(Object.entries(names))));
  applyWhenNew('letters', letters, () => take(applyLetters(letters)));
  applyWhenNew('buttons', buttons, () => take({ buttons }));
  applyWhenNew('files', files, () => take(applyFiles(files)));
  applyStores('look', stores);
};

export { applyLookSlice };
