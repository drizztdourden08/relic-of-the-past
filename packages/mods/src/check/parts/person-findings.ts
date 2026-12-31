/* @layer packages @kind logic */
import { filesIn } from '../../archive/files-in';
import { fileOfItem } from '../../items/file-of-item';
import { itemSchema } from '../../items/item-schema';
import { pictureOfItem } from '../../items/picture-of-item';
import { readModItems } from '../../items/read-mod-items';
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
import type { OwnThings } from './person-findings.type';

const fileFindingsOf = (file: string, text: string, schema: OwnThings['schema']): ModFinding[] => {
  const json = jsonOf(text);
  if ('detail' in json) return [];
  const read = schema.safeParse(json.value);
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

const thingFindings = async (input: CheckInput, { names, fileOf, pictureOf, schema, read }: OwnThings): Promise<ModFinding[]> => {
  const { manifest: { id }, files } = input;
  const lines = { [BASE_LANGUAGE]: Object.fromEntries(lineKeys(files).map((key) => [key, []])) };
  const found = await Promise.all(names.map(async (name): Promise<ModFinding[]> => {
    const [file, picture] = [fileOf(name), pictureOf(name)];
    const text = textIn(files, file);
    if (text === null || 'detail' in jsonOf(text) || !files.has(picture)) return [];
    const faults = fileFindingsOf(file, text, schema);
    if (faults.length > 0) return faults;
    const problem = await caught(() => read(filesIn(id, files), id, { names: [name], lines }));
    if (problem === null) return [];
    return [{ level: 'error', file: 'file' in problem ? problem.file : picture, ...placeOf(problem, text), problem }];
  }));
  return found.flat();
};

const personFindings = async (input: CheckInput): Promise<ModFinding[]> => [
  ...await thingFindings(input, { names: input.manifest.people, fileOf: fileOfPerson, pictureOf: pictureOfPerson, schema: personSchema, read: readModPeople }),
  ...await thingFindings(input, { names: input.manifest.items, fileOf: fileOfItem, pictureOf: pictureOfItem, schema: itemSchema, read: readModItems }),
];

export { personFindings };
