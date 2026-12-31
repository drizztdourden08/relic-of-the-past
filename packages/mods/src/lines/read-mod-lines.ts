/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { jsonOf } from '../manifest/json-of';
import { ModReadError } from '../read/mod-read-error';
import { readModFile } from '../read/read-mod-file';
import type { LinesOfLanguage, ModLines } from '../read/read-mod.type';
import { fileOfLines } from './file-of-lines';
import { linesProblem } from './lines-problem';
import { modLinesSchema } from './mod-lines-schema';
import { MOD_LINES_BYTES } from './mod-lines.constants';

const linesIn = (file: string, text: string): LinesOfLanguage => {
  const json = jsonOf(text);
  if ('detail' in json) throw new ModReadError({ kind: 'not-json', detail: `${file}: ${json.detail}` });
  const read = modLinesSchema.safeParse(json.value);
  if (read.success) return read.data;
  const [issue] = read.error.issues;
  throw new ModReadError({ kind: 'bad-lines', file: [file, ...(issue?.path ?? [])].join(' '), detail: issue?.message ?? '' });
};

const readModLines = async (files: FileStore, id: string, languages: readonly string[]): Promise<ModLines> => {
  const read = async (language: string): Promise<[string, LinesOfLanguage]> => {
    const file = fileOfLines(language);
    return [language, linesIn(file, await readModFile(files, id, file, MOD_LINES_BYTES))];
  };
  const lines = Object.fromEntries(await Promise.all(languages.map(read)));
  const problem = linesProblem(lines);
  if (problem !== null) throw new ModReadError(problem);
  return lines;
};

export { readModLines };
