/* @layer shared-types @kind types */
interface HudWordsByLanguage { en: string; [language: string]: string }

type HudWords = string | { key: string } | { words: HudWordsByLanguage };

export type { HudWords, HudWordsByLanguage };
