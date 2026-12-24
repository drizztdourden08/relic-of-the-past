/* @layer renderer-components @kind logic */
import type { NamePack } from '@rotp/languages';

const withoutLanguage = (pack: NamePack, language: string): NamePack => ({
  ...pack,
  languages: pack.languages.filter(({ key }) => key !== language),
  values: Object.fromEntries(Object.entries(pack.values).filter(([key]) => key !== language)),
});

export { withoutLanguage };
