/* @layer shared-asset-extraction @kind types */
import type { TemplateLanguage } from '../randomizer-templates/randomizer-templates.type';

type QuarterMagicLanguage = TemplateLanguage | 'en' | 'ja';

interface QuarterMagicText {
  readonly lines: readonly string[];
  readonly names: Readonly<Record<string, string>>;
}

export type { QuarterMagicLanguage, QuarterMagicText };
