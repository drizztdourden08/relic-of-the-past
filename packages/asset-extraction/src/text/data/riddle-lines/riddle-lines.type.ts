/* @layer shared-asset-extraction @kind types */
import type { TemplateLanguage } from '../randomizer-templates/randomizer-templates.type';

type RiddleLanguage = TemplateLanguage | 'en' | 'ja';

interface RiddleTexts {
  readonly ask: string;
  readonly closed: string;
  readonly offer: string;
  readonly declined: string;
  readonly accepted: string;
  readonly explain: string;
  readonly right: string;
  readonly carving: string;
  readonly lastRight: string;
  readonly done: string;
  readonly wrong: string;
  readonly learned: string;
  readonly riddles: readonly string[];
  readonly catches: readonly string[];
  readonly choice: string;
}

type RiddleTextsByLanguage<Language extends TemplateLanguage> = Readonly<Record<Language, RiddleTexts>>;

export type { RiddleLanguage, RiddleTexts, RiddleTextsByLanguage };
