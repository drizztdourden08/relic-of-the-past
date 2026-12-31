/* @layer shared-game @kind logic */
import type { PackedLangEntry } from '@rotp/asset-extraction';
import {
  buildPackedEntry, groveLines, kLanguages, palaceLines, receiptTemplateTexts, riddleLines, templateLanguage, withBeeShopLines,
  withHandheldMenuLines,
} from '@rotp/asset-extraction';
import { bakedLetterTable, withCyrillicLetters } from '@rotp/game-data';
import type { GlyphMetrics } from '../layout/types';
import { linkForPacks } from '../names/convert/link-for-packs';
import type { LanguageSet } from '../types';
import type { NameBake, NameBakeOptions, SetFont } from './compile.type';
import { bakedMenuNames } from './baked-menu-names';
import { bakedNamedTexts } from './baked-named-texts';
import { bakedTexts } from './baked-texts';
import { compileJapaneseSet } from './compile-japanese-set';
import { compileScreens } from './compile-screens';
import type { NamedParts } from './compile-set.type';
import { NON_BASE_INDEX } from './compile.constants';
import { dungeonCardTexts } from './dungeon-card-texts';
import { nameBakeOf } from './name-bake';
import { quarterMagicTexts } from './quarter-magic-texts';

const namedParts = (set: LanguageSet, bake: NameBake, metrics: GlyphMetrics, names: NameBakeOptions): NamedParts => {
  const dialogue = bakedNamedTexts(set, bake, metrics);
  const menu = bakedMenuNames(set.screens, bake);
  names.onReport?.([...dialogue.report, ...menu.report]);
  return { texts: dialogue.texts, screens: menu.screens };
};

const compileSet = (stored: LanguageSet, font: SetFont, names: NameBakeOptions = {}): PackedLangEntry => {
  const set = linkForPacks(stored, names.namePacks ?? []);
  const bake = nameBakeOf(set, names.namePacks);
  if (set.script === 'japanese') return compileJapaneseSet(set, bake, names);
  const cfg = kLanguages[set.base];
  if (!cfg) throw new Error(`compileSet: unknown base language "${set.base}" for set "${set.id}"`);

  const own = { sheet: font.fontData, widths: Uint8Array.from(font.fontWidth), alphabet: cfg.alphabet };
  const metrics = withCyrillicLetters(own);
  const named = bake === null ? null : namedParts(set, bake, metrics, names);
  const texts = named === null ? bakedTexts(set) : named.texts;
  const language = templateLanguage(set.id, set.base);
  const magic = { set, packs: names.namePacks ?? [], language, metrics };
  const before = [
    ...receiptTemplateTexts(language), ...quarterMagicTexts(magic), ...groveLines(language), ...palaceLines(language), ...riddleLines(language),
  ];
  const templates = withHandheldMenuLines(withBeeShopLines(before, language), language, dungeonCardTexts(magic));
  const table = bakedLetterTable([...texts, ...templates], set.base);
  const packed = buildPackedEntry({
    code: set.base,
    texts: table.texts.slice(0, texts.length),
    templates: table.texts.slice(texts.length),
    fontData: font.fontData,
    fontWidth: font.fontWidth,
    index: NON_BASE_INDEX,
    glyphs: table.glyphs,
    letters: table.letters,
  });

  const screens = compileScreens(named === null ? set.screens : named.screens);
  return { ...packed, code: set.id, base: set.base, ...(screens.length > 0 ? { screens } : {}) };
};

export { compileSet };
