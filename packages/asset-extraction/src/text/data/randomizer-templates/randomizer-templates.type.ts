/* @layer shared-asset-extraction @kind types */
import type { RANDOMIZER_DIALOGUE_TEMPLATES } from './randomizer-templates.constants';

type TemplateLanguage = 'de' | 'es' | 'fr' | 'it' | 'nl' | 'pl' | 'pt' | 'sv';

type SameLength<Lines extends readonly string[]> = { readonly [Position in keyof Lines]: string };

type TemplateLines = SameLength<typeof RANDOMIZER_DIALOGUE_TEMPLATES>;

export type { TemplateLanguage, TemplateLines };
