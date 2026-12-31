/* @layer packages @kind logic */
import { jsonOf } from '../../manifest/json-of';
import { fileOfPerson } from '../../people/file-of-person';
import type { CheckInput } from '../check-input.type';
import { textIn } from '../json/text-in';

const saidByPeople = ({ manifest: { people }, files }: CheckInput): string[] => people.flatMap((name) => {
  const json = jsonOf(textIn(files, fileOfPerson(name)) ?? '');
  const value: unknown = 'value' in json ? json.value : null;
  return typeof value === 'object' && value !== null && 'says' in value && typeof value.says === 'string' ? [value.says] : [];
});

export { saidByPeople };
