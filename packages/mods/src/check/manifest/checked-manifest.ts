/* @layer packages @kind logic */
import { madeForLater } from '../../manifest/made-for-later';
import { MOD_MANIFEST_FILE } from '../../manifest/mod-manifest.constants';
import { modManifestSchema } from '../../manifest/mod-manifest-schema';
import { jsonPlaces } from '../json/json-places';
import { lineOfPath } from '../json/line-of-path';
import { textIn } from '../json/text-in';
import type { ModFileMap, ModFinding } from '../mod-finding.type';
import type { CheckedManifest } from './checked-manifest.type';
import { ruleFindings } from './rule-findings';
import { shapeFindings } from './shape-findings';

const FIELD_OF_LATER = { 'full-access': 'level', newer: 'api' } as const;

const refused = (finding: Omit<ModFinding, 'file' | 'level'>): CheckedManifest =>
  ({ manifest: null, lines: new Map(), findings: [{ level: 'error', file: MOD_MANIFEST_FILE, ...finding }] });

const checkedManifest = (files: ModFileMap): CheckedManifest => {
  const text = textIn(files, MOD_MANIFEST_FILE);
  if (text === null) return refused({ problem: { kind: 'no-manifest' } });
  const { lines, fault } = jsonPlaces(text);
  if (fault !== null) return { manifest: null, lines, findings: [] };
  const value: unknown = JSON.parse(text);
  const later = madeForLater(value);
  if (later?.kind === 'full-access' || later?.kind === 'newer') return refused({ line: lineOfPath(lines, FIELD_OF_LATER[later.kind]), problem: later });
  const read = modManifestSchema.safeParse(value);
  if (!read.success) return { manifest: null, lines, findings: shapeFindings(value, lines) };
  return { manifest: read.data, lines, findings: ruleFindings(read.data, lines) };
};

export { checkedManifest };
