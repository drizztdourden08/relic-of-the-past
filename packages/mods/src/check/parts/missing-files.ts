/* @layer packages @kind logic */
import { MOD_MANIFEST_FILE } from '../../manifest/mod-manifest.constants';
import { lineOfPath } from '../json/line-of-path';
import type { CheckInput } from '../check-input.type';
import type { ModFinding } from '../mod-finding.type';
import { namedFiles } from './named-files';

const missingFiles = ({ manifest, lines, files }: CheckInput): ModFinding[] =>
  namedFiles(manifest).filter(({ file }) => !files.has(file))
    .map(({ field, file }) => ({ level: 'error', file: MOD_MANIFEST_FILE, line: lineOfPath(lines, field), problem: { kind: 'missing-file', detail: file } }));

export { missingFiles };
