/* @layer packages @kind types */
import type { CountedEngine } from '@rotp/mod-rules';
import type { ModManifest } from '../manifest/mod-manifest.type';
import type { ModFileMap } from './mod-finding.type';

interface CheckInput {
  manifest: ModManifest;
  lines: ReadonlyMap<string, number>;
  files: ModFileMap;
  engine: CountedEngine | undefined;
}

export type { CheckInput };
