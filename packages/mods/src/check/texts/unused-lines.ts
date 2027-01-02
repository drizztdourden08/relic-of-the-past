/* @layer packages @kind logic */
import { fileOfLines } from '../../lines/file-of-lines';
import { BASE_LANGUAGE } from '../../text/mod-text.constants';
import type { CheckInput } from '../check-input.type';
import { jsonPlaces } from '../json/json-places';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import type { ModFinding } from '../mod-finding.type';
import { withoutComments } from '../scripts/without-comments';
import { lineKeys } from './line-keys';
import { saidByPeople } from './said-by-people';
import { GAP_RE, QUOTED_RE } from './unused-lines.constants';

const isPartOf = (piece: string, key: string): boolean => piece !== '' && (key.startsWith(piece) || key.endsWith(piece));

const unusedLines = (input: CheckInput): ModFinding[] => {
  const { manifest: { rules }, files } = input;
  const code = rules === undefined ? '' : textIn(files, rules);
  if (code === null) return [];
  const said = saidByPeople(input);
  const pieces = [...withoutComments(code).matchAll(QUOTED_RE)].flatMap(([, , text = '']) => text.split(GAP_RE));
  const file = fileOfLines(BASE_LANGUAGE);
  const { lines } = jsonPlaces(textIn(files, file) ?? '');
  return lineKeys(files).filter((key) => !said.includes(key) && !pieces.some((piece) => isPartOf(piece, key)))
    .map((key) => ({ level: 'warning', file, line: lineOfPath(lines, key), problem: { kind: 'line-unused', detail: key } }));
};

export { unusedLines };
