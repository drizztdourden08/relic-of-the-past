/* @layer shared-game @kind logic */
import type { PackedLangEntry, ScreenPayload } from '@rotp/asset-extraction';
import { buildJapaneseEntry } from '@rotp/asset-extraction';
import type { LanguageSet } from '../types';
import { bakedNamedTexts } from './baked-named-texts';
import { bakedTexts } from './baked-texts';
import { compileScreens } from './compile-screens';
import type { NameBake, NameBakeOptions } from './compile.type';
import { quarterMagicTexts } from './quarter-magic-texts';

const textOnly = (screens: ScreenPayload | undefined): ScreenPayload | undefined =>
  screens ? { ...screens, tilemapFontData: undefined } : undefined;

const namedTexts = (set: LanguageSet, bake: NameBake, names: NameBakeOptions): string[] => {
  const { texts, report } = bakedNamedTexts(set, bake, null);
  names.onReport?.(report);
  return texts;
};

const compileJapaneseSet = (
  set: LanguageSet, bake: NameBake | null = null, names: NameBakeOptions = {},
): PackedLangEntry => {
  const texts = bake === null ? bakedTexts(set) : namedTexts(set, bake, names);
  const quarterMagic = quarterMagicTexts({ set, packs: names.namePacks ?? [], language: 'ja', metrics: null });
  const packed = buildJapaneseEntry({ code: set.id, texts, quarterMagic });
  const screens = compileScreens(textOnly(set.screens));
  return { ...packed, base: set.base, ...(screens.length > 0 ? { screens } : {}) };
};

export { compileJapaneseSet };
