/* @layer packages @kind logic */
import { filesIn } from '../../archive/files-in';
import { fileOfLines } from '../../lines/file-of-lines';
import { readModLines } from '../../lines/read-mod-lines';
import type { ModProblem } from '../../manifest/mod-problem.type';
import { BASE_LANGUAGE } from '../../text/mod-text.constants';
import type { CheckInput } from '../check-input.type';
import { jsonPlaces } from '../json/json-places';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import type { ModFinding } from '../mod-finding.type';
import { caught } from './caught';

const placeOf = (problem: ModProblem): { file: string; key: string } | null => {
  if (problem.kind === 'letters-japanese') return { file: fileOfLines(BASE_LANGUAGE), key: problem.line };
  if (problem.kind === 'letters') return { file: problem.file, key: problem.line };
  if (problem.kind !== 'bad-lines') return null;
  const [file = '', ...path] = problem.file.split(' ');
  return { file, key: path.length > 0 ? path.join('.') : problem.detail };
};

const lineFindings = async ({ manifest: { id, lines }, files }: CheckInput): Promise<ModFinding[]> => {
  if (lines.some((language) => jsonPlaces(textIn(files, fileOfLines(language)) ?? '').fault !== null)) return [];
  const problem = await caught(() => readModLines(filesIn(id, files), id, lines));
  if (problem === null) return [];
  const place = placeOf(problem);
  if (place === null) return [{ level: 'error', file: fileOfLines(lines[0] ?? BASE_LANGUAGE), problem }];
  const { file, key } = place;
  return [{ level: 'error', file, line: lineOfPath(jsonPlaces(textIn(files, file) ?? '').lines, key), problem }];
};

export { lineFindings };
