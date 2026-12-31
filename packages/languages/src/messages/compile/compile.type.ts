/* @layer shared-game @kind types */
import type { PackedLangEntry, QuarterMagicLanguage, ScreenPayload } from '@rotp/asset-extraction';
import type { GlyphMetrics } from '../layout/types';
import type { FitResult } from '../names/fit/fit.type';
import type { GrammarRules } from '../names/grammar/grammar.type';
import type { NameIndex } from '../names/resolve/name-index.type';
import type { PackNames } from '../names/resolve/name-layers.type';
import type { LanguageSet } from '../types';

type SetFont = {
  fontData: Buffer;
  fontWidth: Buffer;
};

type SetBakeInput = {
  set: LanguageSet;
  fontData: Uint8Array;
  fontWidth: Uint8Array;
  namePacks?: PackNames[];
  code?: string;
};

type NameBake = { index: NameIndex; rules: GrammarRules };

type NameBakeOptions = { namePacks?: PackNames[]; onReport?: (report: FitResult[]) => void };

type QuarterMagicTextsParams = {
  set: LanguageSet;
  packs: PackNames[];
  language: QuarterMagicLanguage;
  metrics: GlyphMetrics | null;
};

type OwnLineTextsParams = Omit<QuarterMagicTextsParams, 'language'> & {
  text: { lines: readonly string[]; names: Readonly<Record<string, string>> };
  plain: readonly string[];
};

type BakedNamedTexts = { texts: string[]; report: FitResult[] };

type BakedMenuNames = { screens: ScreenPayload | undefined; report: FitResult[] };

type BakedLanguages = {
  baseLanguage: PackedLangEntry;
  extraLanguages: PackedLangEntry[];
};

export type {
  BakedLanguages, BakedMenuNames, BakedNamedTexts, NameBake, NameBakeOptions, OwnLineTextsParams, QuarterMagicTextsParams, SetBakeInput,
  SetFont,
};
