/* @layer packages @kind logic */
import { jsonOf } from '../../manifest/json-of';
import { fileOfTable } from '../../tables/file-of-table';
import { ORDINARY_ENEMIES } from '../../tables/mod-tables.constants';
import type { TableName } from '../../tables/mod-tables.type';
import type { CheckInput } from '../check-input.type';
import { jsonPlaces } from '../json/json-places';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import { shownValue } from '../manifest/shown-value';
import type { ModFinding } from '../mod-finding.type';
import { TABLE_SCHEMAS } from './table-findings.constants';

const findingsOf = (name: TableName, file: string, text: string): ModFinding[] => {
  const json = jsonOf(text);
  if ('detail' in json) return [];
  const { lines } = jsonPlaces(text);
  const read = TABLE_SCHEMAS[name].safeParse(json.value);
  if (read.success) {
    if (name !== 'enemies') return [];
    return Object.keys(read.data).filter((type) => !ORDINARY_ENEMIES.has(Number(type)))
      .map((type) => ({ level: 'error', file, line: lineOfPath(lines, type), problem: { kind: 'table-enemy', file, type } }));
  }
  return read.error.issues.flatMap((issue) => (issue.code === 'unrecognized_keys'
    ? issue.keys.map((key) => ({ path: [...issue.path, key], detail: `no field "${key}"` }))
    : [{ path: issue.path, detail: `${issue.path.join('.')} cannot be ${shownValue(json.value, issue.path) ?? 'missing'}` }]))
    .map(({ path, detail }) => ({ level: 'error', file, line: lineOfPath(lines, path.join('.')), problem: { kind: 'bad-table', file, detail } }));
};

const tableFindings = ({ manifest: { tables }, files }: CheckInput): ModFinding[] => tables.flatMap((name) => {
  const file = fileOfTable(name);
  const text = textIn(files, file);
  return text === null ? [] : findingsOf(name, file, text);
});

export { tableFindings };
