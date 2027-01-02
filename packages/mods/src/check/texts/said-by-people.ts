/* @layer packages @kind logic */
import { fileOfItem } from '../../items/file-of-item';
import { jsonOf } from '../../manifest/json-of';
import { fileOfPerson } from '../../people/file-of-person';
import type { CheckInput } from '../check-input.type';
import { textIn } from '../json/text-in';

const saidByPeople = ({ manifest: { people, items }, files }: CheckInput): string[] => [...people.map(fileOfPerson), ...items.map(fileOfItem)].flatMap((file) => {
  const json = jsonOf(textIn(files, file) ?? '');
  const value: unknown = 'value' in json ? json.value : null;
  return typeof value === 'object' && value !== null && 'says' in value && typeof value.says === 'string' ? [value.says] : [];
});

export { saidByPeople };
