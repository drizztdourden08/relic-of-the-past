/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { ModReadError } from './mod-read-error';
import { readModFile } from './read-mod-file';
import { MOD_TEXT_BYTES } from './read-mod.constants';
import type { ModTexts } from './read-mod.type';

const textsIn = (file: string, text: string): Record<string, string> => {
  try {
    const value: unknown = JSON.parse(text);
    if (typeof value === 'object' && value !== null && Object.values(value).every((one) => typeof one === 'string')) return value as Record<string, string>;
  } catch (error) {
    throw new ModReadError({ kind: 'not-json', detail: `${file}: ${error instanceof Error ? error.message : String(error)}` });
  }
  throw new ModReadError({ kind: 'bad-field', field: file, detail: '' });
};

const readModTexts = async (files: FileStore, id: string, languages: readonly string[]): Promise<ModTexts> => {
  const read = async (language: string): Promise<[string, Record<string, string>]> => {
    const file = `texts/${language}.json`;
    return [language, textsIn(file, await readModFile(files, id, file, MOD_TEXT_BYTES))];
  };
  return Object.fromEntries(await Promise.all(languages.map(read)));
};

export { readModTexts };
