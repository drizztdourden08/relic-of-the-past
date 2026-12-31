/* @layer packages @kind logic */
import { filesIn } from '../../archive/files-in';
import type { ModProblem } from '../../manifest/mod-problem.type';
import { jsonOf } from '../../manifest/json-of';
import { fileOfPerson } from '../../people/file-of-person';
import { personSchema } from '../../people/person-schema';
import { pictureOfPerson } from '../../people/picture-of-person';
import { readModPeople } from '../../people/read-mod-people';
import { BASE_LANGUAGE } from '../../text/mod-text.constants';
import type { CheckInput } from '../check-input.type';
import { jsonPlaces } from '../json/json-places';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import { shownValue } from '../manifest/shown-value';
import type { ModFinding } from '../mod-finding.type';
import { lineKeys } from '../texts/line-keys';
import { caught } from './caught';

const fileFindingsOf = (file: string, text: string): ModFinding[] => {
  const json = jsonOf(text);
  if ('detail' in json) return [];
  const read = personSchema.safeParse(json.value);
  if (read.success) return [];
  const { lines } = jsonPlaces(text);
  return read.error.issues.flatMap((issue) => {
    if (issue.code === 'unrecognized_keys') return issue.keys.map((key) => ({ path: [...issue.path, key], detail: `no field "${key}"` }));
    if (issue.path.length === 0) return [{ path: ['says'], detail: 'says, enemy' }];
    return [{ path: issue.path, detail: `${issue.path.join('.')} cannot be ${shownValue(json.value, issue.path) ?? 'missing'}` }];
  }).map(({ path, detail }) => ({ level: 'error', file, line: lineOfPath(lines, path.join('.')), problem: { kind: 'bad-person', file, detail } }));
};

const placeOf = (problem: ModProblem, text: string): { line?: number } => {
  if (problem.kind !== 'person-line') return {};
  return { line: lineOfPath(jsonPlaces(text).lines, 'says') };
};

const personFindings = async (input: CheckInput): Promise<ModFinding[]> => {
  const { manifest: { id, people }, files } = input;
  const lines = { [BASE_LANGUAGE]: Object.fromEntries(lineKeys(files).map((key) => [key, []])) };
  const found = await Promise.all(people.map(async (name): Promise<ModFinding[]> => {
    const file = fileOfPerson(name);
    const text = textIn(files, file);
    if (text === null || 'detail' in jsonOf(text) || !files.has(pictureOfPerson(name))) return [];
    const faults = fileFindingsOf(file, text);
    if (faults.length > 0) return faults;
    const problem = await caught(() => readModPeople(filesIn(id, files), id, { names: [name], lines }));
    if (problem === null) return [];
    return [{ level: 'error', file: 'file' in problem ? problem.file : pictureOfPerson(name), ...placeOf(problem, text), problem }];
  }));
  return found.flat();
};

export { personFindings };
