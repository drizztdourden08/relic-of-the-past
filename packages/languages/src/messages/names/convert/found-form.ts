/* @layer shared-game @kind logic */
import type { FormId, NameValue, SetNameVariable } from '../../variables/types';
import { BREAK_CODE, printTextSpelling, readTextSpelling } from '../resolve/text-spelling';
import type { NameMatch } from './convert.type';
import { setForm } from './set-form';

const knownForm = (value: NameValue, match: NameMatch, text: string): FormId | undefined => (
  Object.entries(value.forms ?? {}).find(([id, spelled]) => {
    const spelling = spelled === text ? readTextSpelling(id) : null;
    return spelling?.form === match.form && spelling.breakId === (match.broken?.breakId ?? null);
  })?.[0]
);

const nextNumber = (value: NameValue): number => (
  1 + Math.max(0, ...Object.keys(value.forms ?? {}).map((id) => readTextSpelling(id)?.number ?? 0))
);

const writtenText = ({ broken, text }: NameMatch): string => (
  broken ? `${broken.head}${BREAK_CODE[broken.breakId]}${broken.tail}` : text
);

const foundForm = (row: SetNameVariable, match: NameMatch): FormId => {
  const value = row.authored ?? row.value;
  const text = writtenText(match);
  const known = knownForm(value, match, text);
  if (known !== undefined) return known;
  const id = printTextSpelling({ number: nextNumber(value), form: match.form, breakId: match.broken?.breakId ?? null });
  setForm(row, id, text);
  return id;
};

export { foundForm };
