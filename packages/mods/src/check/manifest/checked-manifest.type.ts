/* @layer packages @kind types */
import type { ModManifest } from '../../manifest/mod-manifest.type';
import type { ModFinding } from '../mod-finding.type';

interface CheckedManifest {
  manifest: ModManifest | null;
  lines: ReadonlyMap<string, number>;
  findings: readonly ModFinding[];
}

export type { CheckedManifest };
