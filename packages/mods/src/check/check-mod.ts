/* @layer packages @kind logic */
import type { CheckInput } from './check-input.type';
import { fileFindings } from './file-findings';
import { jsonFindings } from './json/json-findings';
import { checkedManifest } from './manifest/checked-manifest';
import type { CheckOptions, ModFileMap, ModFinding } from './mod-finding.type';
import { contentFindings } from './parts/content-findings';
import { hudFindings } from './parts/hud-findings';
import { lineFindings } from './parts/line-findings';
import { missingFiles } from './parts/missing-files';
import { personFindings } from './parts/person-findings';
import { pictureFindings } from './parts/picture-findings';
import { roomFindings } from './parts/room-findings';
import { tableFindings } from './parts/table-findings';
import { rulesFindings } from './rules/rules-findings';
import { nameFindings } from './scripts/name-findings';
import { scriptFindings } from './scripts/script-findings';
import { syntaxFindings } from './scripts/syntax-findings';
import { textFindings } from './texts/text-findings';
import { unusedLines } from './texts/unused-lines';
import { wholeFindings } from './whole-findings';

const isError = ({ level }: ModFinding): boolean => level === 'error';

const inOrder = (one: ModFinding, other: ModFinding): number =>
  Number(isError(other)) - Number(isError(one)) || one.file.localeCompare(other.file, 'en') || (one.line ?? 0) - (other.line ?? 0);

const partFindings = async (input: CheckInput): Promise<ModFinding[]> => [
  ...missingFiles(input),
  ...pictureFindings(input),
  ...await contentFindings(input),
  ...await hudFindings(input),
  ...textFindings(input),
  ...await lineFindings(input),
  ...unusedLines(input),
  ...roomFindings(input),
  ...await personFindings(input),
  ...tableFindings(input),
  ...scriptFindings(input),
  ...nameFindings(input),
  ...rulesFindings(input),
];

const checkMod = async (files: ModFileMap, { engine }: CheckOptions = {}): Promise<ModFinding[]> => {
  const { manifest, lines, findings } = checkedManifest(files);
  const first = [...fileFindings(files), ...jsonFindings(files), ...findings, ...(engine === undefined ? [] : syntaxFindings(files, engine, manifest?.rules))];
  if (manifest === null) return first.sort(inOrder);
  const input: CheckInput = { manifest, lines, files, engine };
  const all = [...first, ...await partFindings(input)];
  return [...all, ...(all.some(isError) ? [] : await wholeFindings(input))].sort(inOrder);
};

export { checkMod };
