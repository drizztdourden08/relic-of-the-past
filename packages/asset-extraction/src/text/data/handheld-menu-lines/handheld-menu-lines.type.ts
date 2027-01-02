/* @layer shared-asset-extraction @kind types */
import type { TemplateLanguage } from '../randomizer-templates/randomizer-templates.type';

type HandheldMenuLanguage = TemplateLanguage | 'en' | 'ja';

interface NamedLines {
  readonly lines: readonly string[];
  readonly names: Readonly<Record<string, string>>;
}

export type { HandheldMenuLanguage, NamedLines };
