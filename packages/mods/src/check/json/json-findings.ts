/* @layer packages @kind logic */
import type { ModFileMap, ModFinding } from '../mod-finding.type';
import { jsonOf } from '../../manifest/json-of';
import { jsonPlaces } from './json-places';
import { textIn } from './text-in';

const jsonFindings = (files: ModFileMap): ModFinding[] => [...files.keys()].filter((file) => file.endsWith('.json')).flatMap((file): ModFinding[] => {
  const text = textIn(files, file) ?? '';
  const read = jsonOf(text);
  if (!('detail' in read)) return [];
  const { fault } = jsonPlaces(text);
  return [{ level: 'error', file, line: fault?.line ?? 1, problem: { kind: 'json-syntax', reason: fault?.reason ?? 'value', detail: read.detail } }];
});

export { jsonFindings };
