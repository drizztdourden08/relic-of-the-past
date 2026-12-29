/* @layer packages @kind logic */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { APP_ARCHIVE } from '../build.constants';

const findPrograms = (folder: string): string[] => {
  const entries = readdirSync(folder, { withFileTypes: true });
  if (entries.some(({ name }) => name === APP_ARCHIVE)) return [folder];
  return entries.filter((entry) => entry.isDirectory()).flatMap(({ name }) => findPrograms(join(folder, name)));
};

export { findPrograms };
