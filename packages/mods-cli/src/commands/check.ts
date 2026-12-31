/* @layer packages @kind logic */
import { checkMod } from '@rotp/mods';
import { rulesEngine } from '../facts/rules-engine';
import { modAt } from '../files/mod-at';
import { sayFindings } from '../say/say-findings';
import { UseError } from '../say/use-error';
import { readOptions } from './read-options';

const check = async (given: readonly string[]): Promise<number> => {
  const { words: [path, ...more], flags } = readOptions(given, [], ['json']);
  if (path === undefined || more.length > 0) throw new UseError('Write one folder or one file: rotp-mod check <folder or .rmod> [--json]');
  const { files, findings } = await modAt(path);
  const all = files.size === 0 && findings.length > 0 ? findings : [...findings, ...await checkMod(files, { engine: await rulesEngine() })];
  return sayFindings(all, flags.has('json'));
};

export { check };
