/* @layer packages @kind logic */
import { MOD_LANGUAGES } from '../../limits/mod-languages.constants';
import { MOD_MANIFEST_FILE } from '../../manifest/mod-manifest.constants';
import { MOD_TEXT_BYTES } from '../../read/read-mod.constants';
import { BASE_LANGUAGE } from '../../text/mod-text.constants';
import type { CheckInput } from '../check-input.type';
import { jsonPlaces } from '../json/json-places';
import { lineOfPath } from '../json/line-of-path';
import type { ModFinding } from '../mod-finding.type';
import { labelsOf } from './labels-of';
import { KEY_LIKE_RE, TEXT_FILE_RE } from './text-findings.constants';
import { textsIn } from './texts-in';
import type { TextFile } from './texts-in.type';

const shapeOf = ({ file, text, values }: TextFile): ModFinding[] => {
  if (text.length > MOD_TEXT_BYTES) return [{ level: 'error', file, problem: { kind: 'too-large', detail: file } }];
  if (values === null) return [{ level: 'error', file, line: 1, problem: { kind: 'text-not-string', detail: '' } }];
  const { lines } = jsonPlaces(text);
  return Object.keys(values).filter((key) => typeof values[key] !== 'string')
    .map((key) => ({ level: 'error', file, line: lineOfPath(lines, key), problem: { kind: 'text-not-string', detail: key } }));
};

const gapsIn = (all: readonly TextFile[]): ModFinding[] => {
  const base = Object.keys(all.find(({ language }) => language === BASE_LANGUAGE)?.values ?? {});
  return all.flatMap(({ language, file, values }) => base.filter((key) => values !== null && !Object.hasOwn(values, key))
    .map((key): ModFinding => ({ level: 'warning', file, problem: { kind: 'text-missing', language, detail: key } })));
};

const labelFindings = ({ manifest, lines }: CheckInput, all: readonly TextFile[]): ModFinding[] => {
  if (all.length === 0) return [];
  const base = all.find(({ language }) => language === BASE_LANGUAGE)?.values ?? {};
  const isKey = (text: string): boolean => KEY_LIKE_RE.test(text) || all.some(({ values }) => values !== null && Object.hasOwn(values, text));
  return labelsOf(manifest).filter(({ text }) => isKey(text) && !Object.hasOwn(base, text))
    .map(({ field, text }) => ({ level: 'warning', file: MOD_MANIFEST_FILE, line: lineOfPath(lines, field), problem: { kind: 'text-unknown', detail: text } }));
};

const listFindings = ({ manifest, lines, files }: CheckInput): ModFinding[] => {
  const strange = manifest.texts.flatMap((language, at): ModFinding[] =>
    (MOD_LANGUAGES.has(language) ? [] : [{ level: 'warning', file: MOD_MANIFEST_FILE, line: lineOfPath(lines, `texts.${at}`), problem: { kind: 'text-language', detail: language } }]));
  const unlisted = [...files.keys()].flatMap((file): ModFinding[] => {
    const language = TEXT_FILE_RE.exec(file)?.[1];
    return language === undefined || manifest.texts.includes(language) ? [] : [{ level: 'warning', file, problem: { kind: 'text-not-listed', detail: language } }];
  });
  return [...strange, ...unlisted];
};

const textFindings = (input: CheckInput): ModFinding[] => {
  const all = textsIn(input);
  return [...all.flatMap(shapeOf), ...gapsIn(all), ...labelFindings(input, all), ...listFindings(input)];
};

export { textFindings };
