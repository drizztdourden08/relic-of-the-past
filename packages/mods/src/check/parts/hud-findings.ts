/* @layer packages @kind logic */
import { filesIn } from '../../archive/files-in';
import { readHudParts } from '../../hud/read-hud-parts';
import type { CheckInput } from '../check-input.type';
import { jsonPlaces } from '../json/json-places';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import type { ModFinding } from '../mod-finding.type';
import { caught } from './caught';

const pathIn = (detail: string): string => (/^[a-z]+((?:\.[\w-]+|\[\d+\])*):/i.exec(detail)?.[1] ?? '').replace(/\[(\d+)\]/g, '.$1').slice(1);

const hudFindings = async ({ manifest, files }: CheckInput): Promise<ModFinding[]> => {
  const findings = await Promise.all(manifest.adds.hud.map(async (part): Promise<ModFinding[]> => {
    const { file } = part;
    const text = textIn(files, file);
    if (text === null || jsonPlaces(text).fault !== null) return [];
    const problem = await caught(() => readHudParts(filesIn(manifest.id, files), { ...manifest, adds: { ...manifest.adds, hud: [part] } }));
    if (problem === null) return [];
    if (problem.kind !== 'bad-content') return [{ level: 'error', file, problem }];
    const detail = problem.detail.slice(`${file}: `.length);
    return [{ level: 'error', file, line: lineOfPath(jsonPlaces(text).lines, pathIn(detail)), problem: { kind: 'bad-content', detail } }];
  }));
  return findings.flat();
};

export { hudFindings };
