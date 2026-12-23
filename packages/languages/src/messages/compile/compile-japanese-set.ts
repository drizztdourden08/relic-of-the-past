/* @layer shared-game @kind logic */
import type { PackedLangEntry, ScreenPayload } from '@rotp/asset-extraction';
import { buildJapaneseEntry } from '@rotp/asset-extraction';
import type { LanguageSet } from '../types';
import { bakedNamedTexts } from './baked-named-texts';
import { bakedTexts } from './baked-texts';
import { compileScreens } from './compile-screens';
import type { NameBake } from './compile.type';

const textOnly = (screens: ScreenPayload | undefined): ScreenPayload | undefined =>
  screens ? { ...screens, tilemapFontData: undefined } : undefined;

const compileJapaneseSet = (set: LanguageSet, bake: NameBake | null = null): PackedLangEntry => {
  const texts = bake === null ? bakedTexts(set) : bakedNamedTexts(set, bake, null).texts;
  const packed = buildJapaneseEntry({ code: set.id, texts });
  const screens = compileScreens(textOnly(set.screens));
  return { ...packed, base: set.base, ...(screens.length > 0 ? { screens } : {}) };
};

export { compileJapaneseSet };
